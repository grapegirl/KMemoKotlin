// Shared by the source and packaged WebView. Data and file operations use the journal's own store.
window.irulPremium = (() => {
  const palettes = {
    forest: ['숲 수첩', '#254a39', '#edf2e6', '#e4ab69'],
    plum: ['자두 수첩', '#59344c', '#faedf1', '#dc997b'],
    ocean: ['바다 수첩', '#264c62', '#e8f2f7', '#eca963']
  };
  const features = [
    ['book', '표지가 있는 PDF 책', '고른 꿈과 사진을 한 권으로 엮어요.'],
    ['year', '올해의 꿈 엽서', '한 해 동안 이룬 꿈을 이미지로 간직해요.'],
    ['theme', '수첩과 위젯 테마', '수첩과 진행률 위젯의 색을 골라요.'],
    ['plan','단계 템플릿과 일정 조정','준비 단계를 다시 쓰고 밀린 일정을 함께 옮겨요.'],
    ['fund','목표 저축 계산','남은 금액과 매달 모을 돈으로 달성 기간을 계산해요.'],
    ['letter','미래의 나에게','정한 날짜에 열어 볼 편지를 꿈에 남겨요.'],
    ['photos','시작과 지금','두 장의 사진을 한 장의 기념 엽서에 담아요.'],
    ['backup', '암호 백업', '비밀번호로 잠근 파일에 기록을 보관해요.']
  ];
  const context = {plans:'프리미엄 일정 조정',explore:'단계 템플릿 보기',home:'프리미엄 수첩', settings:'프리미엄 관리 · 구매 복원', album:'프리미엄 앨범', year:'올해의 꿈 엽서'};
  let api;
  function state() {
    try { return JSON.parse(window.Device.premiumState()); } catch (_) { return {}; }
  }
  function owned() {
    if (!state().owned) throw Error('프리미엄 구매를 확인해 주세요.');
  }
  function open(feature, ids) { api.go('premium', {feature, ids}); }
  function entry(route) {
    return context[route] && !window.Device?.isMemoWindow?.() && api.h(api.Btn, {
      kind:'wide', onClick:()=>open(route === 'year' ? 'year' : ['plans','explore'].includes(route) ? 'plan' : '')
    }, context[route]);
  }
  function palette() { return palettes[api.T.prefs.premiumTheme] || palettes.forest; }
  function applyTheme() {
    const name = state().owned ? api.T.prefs.premiumTheme : '';
    document.documentElement.dataset.notebook = palettes[name] ? name : '';
  }
  function setup(bindings) {
    api = bindings;
    applyTheme();
    window.addEventListener('premium-change', () => { applyTheme(); api.notify(); });
  }
  function art(heading, subtitle, lines, colors, width = 900, height = 1274) {
    const c = document.createElement('canvas');
    c.width = width; c.height = height;
    const g = c.getContext('2d');
    g.fillStyle = colors[1]; g.fillRect(0,0,width,height);
    g.fillStyle = colors[0]; g.fillRect(30,30,width-60,height-60);
    g.fillStyle = colors[2]; g.fillRect(width-145,30,44,136);
    g.fillStyle = colors[1]; g.font = '24px sans-serif'; g.fillText('이룰지도',76,142);
    g.font = 'bold 66px sans-serif'; g.fillText(heading,76,326,width-152);
    g.font = '30px sans-serif'; g.fillText(subtitle,76,419,width-152);
    lines.slice(0,8).forEach((line,i)=>g.fillText(line,76,548+i*61,width-152));
    return c;
  }
  async function key(password, salt) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);
    return crypto.subtle.deriveKey({name:'PBKDF2', salt, iterations:310000, hash:'SHA-256'}, base,
      {name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  }
  const magic = new TextEncoder().encode('IRULBAK1');
  async function seal(blob,password) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const bytes = await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(password,salt),await api.readBytes(blob));
    return new Blob([magic,salt,iv,bytes],{type:'application/octet-stream'});
  }
  async function unseal(file,password) {
    const bytes = await api.readBytes(file);
    if (bytes.length < 52 || !magic.every((v,i)=>v===bytes[i])) throw Error('이룰지도 암호 백업 파일을 선택해 주세요.');
    try {
      const plain = await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(24,36)},
        await key(password,bytes.slice(8,24)),bytes.subarray(36));
      return new Blob([plain],{type:'application/zip'});
    } catch (_) { throw Error('비밀번호가 다르거나 파일이 손상됐어요.'); }
  }
  function Screen({route}) {
    const {h,Btn,Head,Field,Select,Pick,useState,Group} = api;
    const current = state(), dreams = api.personal();
    const [feature,setFeature] = useState(route.feature || 'book');
    const [title,setTitle] = useState('나의 버킷리스트');
    const [year,setYear] = useState(String(new Date().getFullYear()));
    const [password,setPassword] = useState(''), [confirm,setConfirm] = useState('');
    const [selected,setSelected] = useState(route.ids || dreams.filter(d=>d.complete).map(d=>d.id));
    const chosen = dreams.filter(d=>selected.includes(d.id));
    const completed = dreams.filter(d=>d.complete && d.completedAt);
    const years = Array.from(new Set([new Date().getFullYear(),...completed.map(d=>new Date(d.completedAt).getFullYear())])).sort((a,b)=>b-a);
    const yearly = completed.filter(d=>new Date(d.completedAt).getFullYear()===Number(year));
    const colors = palette();
    const action = (label,fn,disabled=false) => h(Btn,{kind:'primary wide',disabled,onClick:()=>{owned();return fn();}},label);
    let tools;
    if (feature==='book') tools = [
      h(Field,{label:'책 제목',v:title,maxLength:50,on:setTitle}),
      ...dreams.map(d=>h(api.Check,{key:d.id,v:selected.includes(d.id),on:v=>setSelected(v?[...selected,d.id]:selected.filter(id=>id!==d.id))},d.title)),
      action('표지 PDF 저장 · '+chosen.length+'개 꿈',()=>api.book(chosen,art(title,'꿈 '+chosen.length+'개',chosen.map(d=>d.title),colors)),!chosen.length||!title.trim())
    ];
    if (feature==='year') tools = [
      h(Select,{label:'결산 연도',v:year,on:setYear,items:years.map(y=>[String(y),y+'년'])}),
      h('p',null,year+'년에 이룬 꿈 '+yearly.length+'개'),
      action('결산 엽서 저장',async()=>api.output(await api.canvasBlob(art(year+'년의 꿈','이룬 꿈 '+yearly.length+'개',yearly.map(d=>d.title),colors,900,1100)),
        '이룰지도-'+year+'-엽서.jpg'),!yearly.length)
    ];
    if (feature==='theme') tools = Object.entries(palettes).map(([id,p])=>action(p[0]+(api.T.prefs.premiumTheme===id?' · 적용 중':''),async()=>{
      await api.setPref('premiumTheme',id); applyTheme(); window.Device.setPremiumWidgetTheme(id);
    }));
    if (feature==='backup') tools = [
      h(Field,{label:'백업 비밀번호 (8자 이상)',type:'password',v:password,on:setPassword}),
      h(Field,{label:'비밀번호 확인',type:'password',v:confirm,on:setConfirm}),
      h('p',null,'복원하려면 이 비밀번호가 필요해요.'),
      action('암호 백업 저장',async()=>{const blob=await api.backup(true);await api.output(await seal(blob,password),'이룰지도-암호백업.irbackup');setPassword('');setConfirm('');},password.length<8||password!==confirm)
    ];
    const [dreamId,setDreamId] = useState(dreams.length?dreams[0].id:'');
    const dream = dreams.find(d=>d.id===dreamId);
    const [date,setDate] = useState(api.today());
    const [monthly,setMonthly] = useState('50000');
    const [letter,setLetter] = useState('');
    const dreamPicker = h(Select,{label:'꿈 선택',v:dreamId,on:setDreamId,items:dreams.map(d=>[d.id,d.title])});
    if (feature==='plan') {
      const templates=api.T.prefs.stepTemplates||[];
      const overdue=dream?dream.steps.filter(s=>!s.ok&&s.date&&s.date<api.today()):[];
      tools=[dreamPicker,action('이 꿈의 단계를 템플릿으로 저장',()=>api.setPref('stepTemplates',
        [...templates.filter(t=>t.title!==dream.title),{title:dream.title,steps:dream.steps.map(s=>({text:s.text,minutes:s.minutes}))}]),!dream||!dream.steps.length),
        ...templates.map(t=>action(t.title+' · 새 꿈 작성',()=>api.go('edit',{seed:{title:t.title,steps:t.steps.map(s=>({...s}))}}))),
        h(Field,{label:'밀린 단계의 새 시작일',type:'date',v:date,min:api.today(),on:setDate}),
        action('밀린 단계 '+overdue.length+'개 일정 옮기기',()=>api.change(dreamId,d=>{
          const first=overdue.map(s=>s.date).sort()[0];
          const offset=(Date.parse(date)-Date.parse(first))/86400000;
          for(const s of d.steps) if(overdue.some(old=>old.id===s.id)) {
            const day=new Date(s.date+'T12:00:00');day.setDate(day.getDate()+offset);
            s.date=api.today(day);
            if(s.remind){const reminder=new Date(s.remind);reminder.setDate(reminder.getDate()+offset);s.remind=api.today(reminder)+'T'+s.remind.slice(11,16);}
          }
        }),!overdue.length||!date||date<api.today())];
    }
    if (feature==='fund') {
      const remaining=dream?Math.max(0,Number(dream.fund||0)-Number(dream.saving||0)):0;
      tools=[dreamPicker,h(Field,{label:'매달 모을 금액 (원)',type:'number',v:monthly,min:1,on:setMonthly}),
        h('p',null,dream&&dream.fund>0?'남은 금액 '+remaining.toLocaleString('ko-KR')+'원'+(Number(monthly)>0?' · 예상 '+Math.ceil(remaining/Number(monthly))+'개월':''):'꿈 편집에서 저축 목표 금액을 먼저 입력해 주세요.')];
    }
    if (feature==='letter') {
      const saved=dream&&dream.premiumLetter;
      tools=[dreamPicker,saved?h('p',null,saved.date<=api.today()?saved.text:saved.date+'에 편지를 열 수 있어요.'):
        [h(Field,{label:'편지를 열 날짜',type:'date',v:date,on:setDate,min:api.today()}),
        h('label',null,'미래의 나에게',h('textarea',{value:letter,maxLength:4000,onInput:e=>setLetter(e.currentTarget.value)})),
        action('편지 봉인하기',async()=>{await api.change(dreamId,d=>{d.premiumLetter={text:letter.trim(),date};});setLetter('');},!dream||!letter.trim()||!date||date<api.today())]];
    }
    if(feature==='photos') {
      const refs=dream?Array.from(new Set([dream.cover,...dream.photos,dream.proof].filter(Boolean))):[];
      const last=dream&&(dream.proof||refs[refs.length-1]);
      const first=refs.find(ref=>ref!==last);
      tools=[dreamPicker,h('p',null,'표지 사진과 최근 인증 사진을 한 장에 나란히 담아요.'),
        action('전후 비교 엽서 저장',async()=>{
          const c=art('시작과 지금',dream.title,[],colors,900,1100),g=c.getContext('2d');
          const images=await Promise.all([first,last].map(api.imageSource));
          images.forEach((im,i)=>{api.drawCover(g,im,65+i*395,482,375,405);g.fillText(i?'지금':'시작',65+i*395,958);});
          await api.output(await api.canvasBlob(c),'이룰지도-전후엽서.jpg');
        },refs.length<2)];
    }
    return h('section',{class:'premium-screen'},h(Head,{title:'이룰지도 프리미엄'}),
      h('div',{class:'premium-cover'},h('div',null,'이룰지도'),h('h2',null,feature==='book'?title:features.find(v=>v[0]===feature)[1]),h('small',null,'나의 버킷리스트 수첩')),
      h('p',null,current.owned?'프리미엄 이용 중 · 광고 없이 기록하세요.':'한 번 구매하면 하단 광고가 사라지고 아래 기능이 열려요.'),
      h('div',{class:'grid'},features.map(([id,label])=>h(Btn,{key:id,'aria-pressed':id===feature,onClick:()=>setFeature(id)},label))),
      h('p',null,features.find(v=>v[0]===feature)[2]),
      current.owned?tools:h(Btn,{kind:'primary wide',disabled:!current.ready,onClick:()=>window.Device.buyPremium()},
        current.pending?'결제 승인 대기 중':current.price?current.price+' · 한 번 구매':'상품 확인 중'),
      h('p',{role:'status'},current.message||(!current.ready&&!current.owned&&!current.price?'상품을 확인할 수 없으면 구매 복원을 눌러 다시 연결하세요.':'')),
      h(Btn,{kind:'wide',onClick:()=>window.Device?.restorePremium?.()},'구매 복원'),
      h(Group,{title:'암호 백업 복원'},h(Field,{label:'파일 비밀번호',type:'password',v:password,on:setPassword}),
        h(Pick,{label:'암호 백업 파일 선택',accept:'*/*',on:async files=>{if(files[0]){await api.restore(await unseal(files[0],password));setPassword('');}}})));
  }
  return {setup, Screen, entry, open};
})();
