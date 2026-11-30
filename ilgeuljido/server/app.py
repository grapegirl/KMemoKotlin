"""읽을지도 social and private-sync service. WSGI entry point: app:application."""
import datetime as dt
import hashlib
import hmac
import html
import json
import os
import re
import secrets
import sqlite3
import time
from contextlib import closing
from http.cookies import SimpleCookie
from http import HTTPStatus
from urllib.parse import parse_qs
from wsgiref.simple_server import make_server

DB = os.environ.get("READMAP_DB", "readmap.sqlite3")
KINDS = ("books", "shelves", "reviews", "notes", "logs", "collections", "loans", "profile")
SCHEMA = """
PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,handle TEXT UNIQUE COLLATE NOCASE,name TEXT,salt TEXT,pass TEXT);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid TEXT,expires INTEGER);
CREATE TABLE IF NOT EXISTS attempts(subject TEXT PRIMARY KEY,since INTEGER,hits INTEGER);
CREATE TABLE IF NOT EXISTS records(owner TEXT,kind TEXT,id TEXT,stamp TEXT,data TEXT,PRIMARY KEY(owner,kind,id));
CREATE UNIQUE INDEX IF NOT EXISTS global_review_id ON records(id) WHERE kind='reviews';
CREATE TABLE IF NOT EXISTS friends(a TEXT,b TEXT,sender TEXT,status TEXT,PRIMARY KEY(a,b));
CREATE TABLE IF NOT EXISTS follows(a TEXT,b TEXT,PRIMARY KEY(a,b));
CREATE TABLE IF NOT EXISTS blocks(a TEXT,b TEXT,PRIMARY KEY(a,b));
CREATE TABLE IF NOT EXISTS letters(id TEXT PRIMARY KEY,a TEXT,b TEXT,data TEXT,created REAL);
CREATE TABLE IF NOT EXISTS exchanges(id TEXT PRIMARY KEY,a TEXT,b TEXT,book TEXT,first TEXT,second TEXT,created REAL);
CREATE TABLE IF NOT EXISTS comments(id TEXT PRIMARY KEY,review TEXT,owner TEXT,txt TEXT,created REAL);
CREATE TABLE IF NOT EXISTS likes(review TEXT,owner TEXT,PRIMARY KEY(review,owner));
CREATE TABLE IF NOT EXISTS reports(id TEXT PRIMARY KEY,review TEXT,owner TEXT,reason TEXT,created REAL);
CREATE TABLE IF NOT EXISTS clubs(id TEXT PRIMARY KEY,code TEXT UNIQUE,title TEXT,owner TEXT,plan TEXT);
CREATE TABLE IF NOT EXISTS members(club TEXT,uid TEXT,chapter INTEGER,PRIMARY KEY(club,uid));
CREATE TABLE IF NOT EXISTS candidates(id TEXT PRIMARY KEY,club TEXT,book TEXT,UNIQUE(club,book));
CREATE TABLE IF NOT EXISTS ballots(club TEXT,uid TEXT,candidate TEXT,PRIMARY KEY(club,uid));
CREATE TABLE IF NOT EXISTS posts(id TEXT PRIMARY KEY,club TEXT,owner TEXT,chapter INTEGER,txt TEXT,created REAL);
CREATE TABLE IF NOT EXISTS shares(key TEXT PRIMARY KEY,owner TEXT,collection TEXT,UNIQUE(owner,collection));
"""
def clock():
    return dt.datetime.now(dt.timezone.utc).isoformat(timespec="milliseconds").replace("+00:00","Z")

def pack(a):
    return json.dumps(a,ensure_ascii=False,separators=(",",":"))

def uid():
    return secrets.token_hex(16)

def tokenhash(t):
    return hashlib.sha256(t.encode()).hexdigest()

def password(p,salt):
    return hashlib.scrypt(p.encode(),salt=bytes.fromhex(salt),n=2**14,r=8,p=1).hex()

class Problem(Exception):
    def __init__(self,status,message):
        self.status=status
        super().__init__(message)

def require(value, status=400, msg="입력 내용을 확인해 주세요."):
    if not value:
        raise Problem(status,msg)

def short(d,key,limit=300,required=True):
    val=d.get(key,"")
    require(isinstance(val,str) and len(val)<=limit and (not required or val.strip()))
    return val.strip()

def one(c,q,*a):
    return c.execute(q,a).fetchone()

def rows(c,q,*a):
    return c.execute(q,a).fetchall()

def person(c,v):
    r=one(c,"select id,handle,name from users where id=?",v)
    require(r,404,"독자를 찾을 수 없어요.")
    return dict(r)

def blocked(c,a,b):
    return bool(one(c,"select 1 from blocks where (a=? and b=?) or (a=? and b=?)",a,b,b,a))

def relation(c,a,b):
    left,right=sorted([a,b])
    r=one(c,"select status from friends where a=? and b=?",left,right)
    return r[0] if r else ""

def readable(c,viewer,owner,review):
    if review.get("deleted"):return False
    if viewer==owner:return True
    if viewer and blocked(c,viewer,owner):return False
    scope=review.get("scope","private")
    return scope=="public" or bool(viewer and scope=="friends" and relation(c,viewer,owner)=="friend")

def record(c,u,kind,key,*,include_deleted=False):
    r=one(c,"select data from records where owner=? and kind=? and id=?",u,kind,key)
    v=json.loads(r[0]) if r else {}
    return v if include_deleted or not v.get("deleted") else {}

def publicbook(b):
    keep=("id","title","author","isbn","genre","cover","source","publisher","release","pages","summary","series","volume")
    return {k:b[k] for k in keep if k in b}

def publicreview(c,viewer,uid,r):
    b=publicbook(record(c,uid,"books",r.get("bookId","")))
    return {k:r[k] for k in ("id","bookId","line","body","scope","stars","spoiler","recommend","date") if k in r} | {"book":b,"owner":uid,"name":person(c,uid)["name"]}

def get_review(c,u,key):
    row=one(c,"select owner,data from records where kind='reviews' and id=?",key)
    require(row,404,"리뷰를 찾을 수 없어요.")
    review=json.loads(row["data"])
    require(readable(c,u,row["owner"],review),403,"이 리뷰를 볼 수 있는 친구 계정으로 로그인해 주세요.")
    return row["owner"],review

def cred(c,data,mode):
    handle=short(data,"handle",32).lower()
    require(re.fullmatch(r"[a-z0-9가-힣_.-]{3,32}",handle),400,"아이디는 한글·영문·숫자 등 3~32자로 입력해 주세요.")
    pw=data.get("password","")
    require(isinstance(pw,str) and 8<=len(pw)<=200,400,"비밀번호는 8~200자로 입력해 주세요.")
    t=int(time.time())
    attempt=one(c,"select since,hits from attempts where subject=?",handle)
    if attempt and t-attempt["since"]<600 and attempt["hits"]>=12:raise Problem(429,"잠시 뒤 다시 시도해 주세요.")
    if mode=="register":
        require(not one(c,"select 1 from users where handle=?",handle),409,"사용 중인 아이디예요.")
        salt=secrets.token_hex(16)
        c.execute("insert into users values(?,?,?,?,?)",(uid(),handle,short(data,"name",40,False) or handle,salt,password(pw,salt)))
    user=one(c,"select * from users where handle=?",handle)
    if not user or not hmac.compare_digest(password(pw,user["salt"] if user else "0"*32),user["pass"] if user else ""):
        hits=attempt["hits"]+1 if attempt and t-attempt["since"]<600 else 1
        since=attempt["since"] if hits>1 else t
        c.execute("insert or replace into attempts values(?,?,?)",(handle,since,hits));c.commit()
        raise Problem(401,"아이디 또는 비밀번호를 확인해 주세요.")
    c.execute("delete from attempts where subject=?",(handle,))
    token=secrets.token_urlsafe(36)
    c.execute("delete from sessions where expires<?",(t,))
    c.execute("insert into sessions values(?,?,?)",(tokenhash(token),user["id"],t+2592000))
    return person(c,user["id"])|{"token":token}

def current(c,env):
    auth=env.get("HTTP_AUTHORIZATION","");token=""
    if auth.startswith("Bearer "):token=auth[7:]
    elif env.get("HTTP_COOKIE"):
        try:
            cookies=SimpleCookie(env["HTTP_COOKIE"]);token=cookies["readmap"].value if "readmap" in cookies else ""
        except Exception:pass
    row=one(c,"select uid from sessions where token=? and expires>?",tokenhash(token),time.time()) if token else None
    return (row[0] if row else ""),token

def save_row(c,owner,kind,d):
    require(isinstance(d,dict))
    key=short(d,"id",180);stamp=short(d,"updated",32);require(re.fullmatch(r"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z",stamp))
    if kind=="reviews":
        require(d.get("scope","private") in ("private","friends","public"))
        other=one(c,"select owner from records where kind='reviews' and id=?",key)
        require(not other or other[0]==owner,409,"다른 리뷰가 이미 같은 ID를 사용해요.")
    c.execute("""insert into records values(?,?,?,?,?) on conflict(owner,kind,id) do update set stamp=excluded.stamp,data=excluded.data where excluded.stamp>records.stamp""",(owner,kind,key,stamp,pack(d)))

def exchange_view(c,u,r):
    first=u==r["a"];mine=r["first" if first else "second"];theirs=r["second" if first else "first"]
    return {"id":r["id"],"book":json.loads(r["book"]),"otherName":person(c,r["b" if first else "a"])["name"],"mine":mine,"open":bool(mine and theirs),"other":theirs if mine and theirs else ""}

def social(c,u):
    fs=[];inq=[]
    for r in rows(c,"select * from friends where a=? or b=?",u,u):
        other=r["b"] if r["a"]==u else r["a"]
        if blocked(c,u,other):continue
        if r["status"]=="friend":fs.append(person(c,other))
        elif r["sender"]!=u:inq.append(person(c,other))
    letters=[]
    for r in rows(c,"select * from letters where a=? or b=? order by created desc",u,u):
        if not blocked(c,r["a"],r["b"]):letters.append(json.loads(r["data"])|{"id":r["id"],"from":r["a"],"fromName":person(c,r["a"])["name"],"toName":person(c,r["b"])["name"]})
    ex=[exchange_view(c,u,r) for r in rows(c,"select * from exchanges where a=? or b=? order by created desc",u,u) if not blocked(c,r["a"],r["b"])]
    clubs=[dict(r) for r in rows(c,"select c.id,c.title from clubs c join members m on m.club=c.id where m.uid=? order by c.title",u)]
    return {"friends":fs,"incoming":inq,"letters":letters,"exchanges":ex,"clubs":clubs}

def reviews_by(c,u,owner):
    arr=[]
    for r in rows(c,"select data from records where owner=? and kind='reviews' order by stamp desc",owner):
        v=json.loads(r[0])
        if readable(c,u,owner,v):arr.append(v)
    return arr

def common(c,u,other):
    mine={r["bookId"]:r for r in reviews_by(c,u,u) if r.get("bookId")}
    same={}
    for r in reviews_by(c,u,other):
        k=r.get("bookId","")
        if k in mine and k not in same:same[k]={"title":record(c,other,"books",k).get("title",""),"mine":mine[k].get("stars"),"theirs":r.get("stars")}
    return list(same.values())

def clubdata(c,u,k):
    cl=one(c,"select * from clubs where id=?",k);member=one(c,"select chapter from members where club=? and uid=?",k,u)
    require(cl and member,403,"모임 참여가 필요해요.")
    votes=[]
    for r in rows(c,"select * from candidates where club=?",k):
        votes.append({"id":r["id"],"title":json.loads(r["book"])["title"],"count":one(c,"select count(*) from ballots where club=? and candidate=?",k,r["id"])[0],"mine":bool(one(c,"select 1 from ballots where club=? and uid=? and candidate=?",k,u,r["id"]))})
    posts=[{"chapter":r["chapter"],"text":r["txt"],"name":person(c,r["owner"])["name"]} for r in rows(c,"select * from posts where club=? and chapter<=? order by created desc",k,member[0]) if not blocked(c,u,r["owner"])]
    return dict(cl)|{"chapter":member[0],"count":one(c,"select count(*) from members where club=?",k)[0],"votes":votes,"posts":posts}

def handle(c,u,token,op,d):
    if op in ("login","register"):return cred(c,d,op)
    require(u,401,"로그인이 필요해요.")
    if op=="logout":c.execute("delete from sessions where token=?",(tokenhash(token),));return {}
    if op=="sync":
        batch=d.get("records",{});require(isinstance(batch,dict))
        for kind,items in batch.items():
            require(kind in KINDS and isinstance(items,list) and len(items)<=25000)
            for item in items:save_row(c,u,kind,item)
        result={k:[] for k in KINDS}
        for r in rows(c,"select kind,data from records where owner=?",u):result[r["kind"]].append(json.loads(r["data"]))
        return {"records":result}
    if op=="people":
        q=short(d,"q",80);found=rows(c,"select id,handle,name from users where id<>? and (instr(handle,?) or instr(name,?)) order by name limit 40",u,q,q)
        return {"items":[dict(r) for r in found if not blocked(c,u,r["id"])]}
    if op=="similar":
        hits=[]
        for r in rows(c,"select id,name from users where id<>? limit 500",u):
            if blocked(c,u,r[0]):continue
            shared=common(c,u,r[0])
            if shared:
                diff=sum(abs(float(s["mine"] or 0)-float(s["theirs"] or 0)) for s in shared)/len(shared)
                hits.append(dict(r)|{"overlap":len(shared),"diff":diff})
        return {"items":sorted(hits,key=lambda h:(h["diff"],-h["overlap"]))[:20]}
    if op=="social":return social(c,u)
    if op in ("friend","accept","follow","block","profile"):
        k=short(d,"id",64);peer=person(c,k);require(u!=k)
        a,b=sorted([u,k])
        if op=="block":
            c.execute("insert or ignore into blocks values(?,?)",(u,k));c.execute("delete from friends where a=? and b=?",(a,b));c.execute("delete from follows where (a=? and b=?) or (a=? and b=?)",(a,b,b,a));return {}
        require(not blocked(c,u,k),403,"이 독자와 연결할 수 없어요.")
        if op=="profile":return {"person":peer,"relation":relation(c,u,k),"following":bool(one(c,"select 1 from follows where a=? and b=?",u,k)),"common":common(c,u,k),"reviews":[publicreview(c,u,k,r) for r in reviews_by(c,u,k)]}
        if op=="friend":c.execute("insert or ignore into friends values(?,?,?,'pending')",(a,b,u))
        if op=="accept":
            q=c.execute("update friends set status='friend' where a=? and b=? and sender=? and status='pending'",(a,b,k));require(q.rowcount,404,"대기 중인 요청이 없어요.")
        if op=="follow":
            if not c.execute("delete from follows where a=? and b=?",(u,k)).rowcount:c.execute("insert into follows values(?,?)",(u,k))
        return {}
    if op=="feed":
        out=[]
        for row in rows(c,"select owner,data from records where kind='reviews' order by stamp desc"):
            owner=row["owner"];r=json.loads(row["data"])
            if d.get("bookId") and r.get("bookId")!=d["bookId"]:continue
            if d.get("kind")=="friends":
                if not (relation(c,u,owner)=="friend" or one(c,"select 1 from follows where a=? and b=?",u,owner)):continue
            elif r.get("scope")!="public" and not d.get("bookId"):continue
            if readable(c,u,owner,r):out.append(publicreview(c,u,owner,r))
            if len(out)>=100:break
        return {"items":out}
    if op in ("thread","like","comment","report"):
        k=short(d,"id",180);owner,r=get_review(c,u,k)
        if op=="thread":return {"review":publicreview(c,u,owner,r),"likes":one(c,"select count(*) from likes where review=?",k)[0],"comments":[{"name":person(c,x["owner"])["name"],"text":x["txt"]} for x in rows(c,"select owner,txt from comments where review=? order by created",k) if not blocked(c,u,x["owner"])]}
        if op=="like":
            if not c.execute("delete from likes where review=? and owner=?",(k,u)).rowcount:c.execute("insert into likes values(?,?)",(k,u))
        if op=="comment":c.execute("insert into comments values(?,?,?,?,?)",(uid(),k,u,short(d,"text",1000),time.time()))
        if op=="report":c.execute("insert into reports values(?,?,?,?,?)",(uid(),k,u,short(d,"reason",2000),time.time()))
        return {}
    if op in ("letter","exchange"):
        other=short(d,"to",64)
        require(relation(c,u,other)=="friend" and not blocked(c,u,other),403,"연결된 친구에게 보낼 수 있어요.")
        b=d.get("book");require(b is None or isinstance(b,dict) and b.get("id") and b.get("title"))
        book=publicbook(b) if b else None
        if op=="letter":c.execute("insert into letters values(?,?,?,?,?)",(uid(),u,other,pack({"kind":short(d,"kind",25),"text":short(d,"text",6000),"book":book}),time.time()))
        else:
            require(book);c.execute("insert into exchanges values(?,?,?,?,?,?,?)",(uid(),u,other,pack(book),"","",time.time()))
        return {}
    if op=="exchange-answer":
        k=short(d,"id",64);r=one(c,"select * from exchanges where id=?",k);require(r and u in (r["a"],r["b"]) and not blocked(c,r["a"],r["b"]),403)
        col="first" if r["a"]==u else "second"
        c.execute("update exchanges set "+col+"=? where id=?",(short(d,"text",6000),k));return {}
    if op=="club-new":
        k=uid();code=secrets.token_hex(5).upper();c.execute("insert into clubs values(?,?,?,?,?)",(k,code,short(d,"title",80),u,""));c.execute("insert into members values(?,?,0)",(k,u));return {"id":k}
    if op=="club-join":
        r=one(c,"select id,owner from clubs where code=?",short(d,"code",40).upper());require(r and not blocked(c,u,r["owner"]),404,"초대 코드를 확인해 주세요.")
        c.execute("insert or ignore into members values(?,?,0)",(r["id"],u));return {"id":r["id"]}
    if op in ("club","club-action"):
        k=short(d,"id",64);info=clubdata(c,u,k)
        if op=="club":return info
        a=d.get("act")
        if a=="plan":require(info["owner"]==u,403);c.execute("update clubs set plan=? where id=?",(short(d,"plan",6000),k))
        elif a=="progress":c.execute("update members set chapter=? where club=? and uid=?",(max(0,min(9999,int(d["chapter"]))),k,u))
        elif a=="post":
            chap=int(d.get("chapter",0));require(0<=chap<=info["chapter"],400,"읽은 장 안에서 글을 남겨주세요.");c.execute("insert into posts values(?,?,?,?,?,?)",(uid(),k,u,chap,short(d,"text",6000),time.time()))
        elif a=="candidate":
            b=d.get("book",{});candidate=short(b,"id",180);title=short(b,"title",400);c.execute("insert or ignore into candidates values(?,?,?)",(uid(),k,pack({"id":candidate,"title":title})))
        elif a=="vote":
            pk=short(d,"candidate",64);require(one(c,"select 1 from candidates where id=? and club=?",pk,k),404)
            if not c.execute("delete from ballots where club=? and uid=? and candidate=?",(k,u,pk)).rowcount:c.execute("insert or replace into ballots values(?,?,?)",(k,u,pk))
        else:raise Problem(400,"작업을 확인해 주세요.")
        return {}
    if op=="collection":
        k=short(d,"id",180);require(record(c,u,"collections",k),404)
        c.execute("insert or ignore into shares values(?,?,?)",(uid(),u,k))
        return {"key":one(c,"select key from shares where owner=? and collection=?",u,k)[0]}
    raise Problem(404,"기능을 찾을 수 없어요.")

def web(c,u,token,path,form):
    e=lambda x:html.escape(str(x),quote=True)
    def htmlpage(title,content,status=200,extra=()):
        head="""<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>읽을지도</title><style>*{box-sizing:border-box}body{background:#c9e4ee;color:#172840;font:17px/1.65 system-ui,sans-serif;margin:0;padding:24px 12px}main{max-width:540px;margin:auto;background:#fff8ed;border-radius:24px;padding:22px;box-shadow:0 4px 12px #38546c25}h1{font-size:1.55em}img{max-width:130px;max-height:175px;object-fit:contain}p{white-space:pre-wrap}button,input{font:inherit;padding:10px;border-radius:11px;border:1px solid #cbc4b7}button{background:#fbd4a8}form{display:grid;gap:8px}small{color:#4a5d69}</style><main><b>읽을지도</b>"""
        return status,"text/html; charset=utf-8",(head+"<h1>"+e(title)+"</h1>"+content+"</main></html>").encode(),list(extra)
    def login(back):
        return '<form method="post" action="/login"><input type="hidden" name="back" value="'+e(back)+'"><input required name="handle" aria-label="아이디" placeholder="아이디" autocomplete="username"><input required type="password" name="password" aria-label="비밀번호" placeholder="비밀번호" autocomplete="current-password"><button>로그인</button></form>'
    if path=="/login":
        back=form.get("back","/")
        try:a=cred(c,form,"login")
        except Problem as exc:return htmlpage("로그인",'<p>'+e(exc)+'</p>'+login(back),exc.status)
        if not re.fullmatch(r"/[rs]/[\w-]{1,180}",back):back="/"
        return 303,"text/plain",b"",[("Location",back),("Set-Cookie","readmap="+a["token"]+"; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=2592000")]
    if path.startswith("/s/"):
        key=path[3:];sr=one(c,"select owner,collection from shares where key=?",key)
        require(sr,404,"책장을 찾을 수 없어요.");require(not(u and blocked(c,u,sr["owner"])),403)
        col=record(c,sr["owner"],"collections",sr["collection"]);require(col,404)
        parts=[]
        for k in col.get("ids",[]):
            b=record(c,sr["owner"],"books",k)
            if b:parts.append("<article><b>"+e(b.get("title",""))+"</b> · "+e(b.get("author",""))+"</article>")
        return htmlpage(col.get("title","공유 책장"),"".join(parts))
    if path.startswith(("/r/","/want/")):
        key=path.split("/")[-1]
        try:owner,r=get_review(c,u,key)
        except Problem as exc:
            if exc.status==403 and not u:return htmlpage("친구 공개 리뷰",'<p>연결된 친구 계정으로 로그인하면 읽을 수 있어요.</p>'+login("/r/"+key),403)
            raise
        b=publicbook(record(c,owner,"books",r["bookId"]));require(b,404)
        if path.startswith("/want/"):
            if not u:return htmlpage("내 서재에 담기",login("/r/"+key))
            prev=record(c,u,"shelves",b["id"],include_deleted=True);stamp=clock()
            if not record(c,u,"books",b["id"]):save_row(c,u,"books",b|{"updated":stamp})
            if not prev or prev.get("deleted"):
                if prev.get("updated","") >= stamp:
                    previous=dt.datetime.fromisoformat(prev["updated"].replace("Z","+00:00"))
                    stamp=(previous+dt.timedelta(milliseconds=1)).isoformat(timespec="milliseconds").replace("+00:00","Z")
                entry={"page":0,"cycles":[]} | prev | {"id":b["id"],"updated":stamp,"status":"wish","deleted":False}
                save_row(c,u,"shelves",entry)
            return htmlpage("내 서재에 담았어요.","<p>"+e(b.get("title",""))+"</p>")
        src=b.get("cover","");pic='<img alt="책 표지" src="'+e(src)+'">' if re.match(r"^https://",src) else ""
        body=pic+"<p>"+e(b.get("author",""))+"</p><small>"+e(person(c,owner)["name"])+" · ★ "+e(r.get("stars",""))+"</small><h2>"+e(r.get("line",""))+"</h2>"
        review="<p>"+e(r.get("body",""))+"</p>"
        body+=("<details><summary>스포일러 펼치기</summary>"+review+"</details>") if r.get("spoiler") else review
        body+='<form method="post" action="/want/'+e(key)+'"><button>읽고 싶어요 · 내 서재에 담기</button></form>'
        return htmlpage(b.get("title","책 리뷰"),body)
    if path=="/":return htmlpage("책 리뷰와 신간 소식","<p>친구가 보낸 리뷰나 책장 링크를 열어주세요.</p>")
    raise Problem(404,"페이지를 찾을 수 없어요.")

def application(env,respond):
    path=env.get("PATH_INFO","/");method=env["REQUEST_METHOD"];api=path.startswith("/api/")
    try:
        limit=int(env.get("CONTENT_LENGTH") or 0);require(0<=limit<=8_000_000,413,"파일이 너무 커요.")
        body=env["wsgi.input"].read(limit)
        with closing(sqlite3.connect(DB,timeout=15)) as c:
            c.row_factory=sqlite3.Row
            with c:
                u,token=current(c,env)
                if api:
                    if method=="GET":require(path in ("/api/social","/api/health"),405)
                    else:require(method=="POST",405)
                    data=json.loads(body or b"{}");require(isinstance(data,dict))
                    obj={"ok":True} if path=="/api/health" else handle(c,u,token,path[5:],data)
                    code,mime,payload,extra=200,"application/json; charset=utf-8",pack(obj).encode(),[]
                else:
                    if path=="/login" or path.startswith("/want/"):require(method=="POST",405)
                    else:require(method=="GET",405)
                    form={k:v[-1] for k,v in parse_qs(body.decode()).items()}
                    code,mime,payload,extra=web(c,u,token,path,form)
    except (Problem,ValueError,KeyError,TypeError,sqlite3.IntegrityError) as ex:
        code=ex.status if isinstance(ex,Problem) else 400
        msg=str(ex) if isinstance(ex,Problem) else "입력 내용을 확인해 주세요."
        mime="application/json; charset=utf-8" if api else "text/plain; charset=utf-8"
        payload=(pack({"error":msg}) if api else msg).encode();extra=[]
    respond(f"{code} {HTTPStatus(code).phrase}",[("Content-Type",mime),("Content-Length",str(len(payload))),("Cache-Control","no-store"),("X-Content-Type-Options","nosniff"),("Referrer-Policy","no-referrer"),("Content-Security-Policy","default-src 'none'; img-src https:; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'"),*extra]);return [payload]

def init():
    with closing(sqlite3.connect(DB,timeout=15)) as c:c.executescript(SCHEMA)
init()
if __name__=="__main__":
    addr=os.environ.get("READMAP_BIND","127.0.0.1");port=int(os.environ.get("READMAP_PORT","8080"))
    with make_server(addr,port,application) as httpd:httpd.serve_forever()
