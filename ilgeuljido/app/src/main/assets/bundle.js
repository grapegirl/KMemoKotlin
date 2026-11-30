(() => {
  // icons.js
  var Home = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></span>';
  var Compass = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/></svg></span>';
  var BookOpen = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg></span>';
  var NotebookPen = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/></svg></span>';
  var Bell = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></svg></span>';
  var CircleUserRound = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.925 20.056a6 6 0 0 0-11.851.001"/><circle cx="12" cy="11" r="4"/><circle cx="12" cy="12" r="10"/></svg></span>';
  var ChevronRight = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></span>';
  var ChevronLeft = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></span>';
  var Search = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg></span>';
  var Bookmark = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/></svg></span>';
  var Users = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg></span>';
  var PencilLine = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 21h8"/><path d="m15 5 4 4"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg></span>';
  var Menu = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg></span>';
  var Camera = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/></svg></span>';
  var X = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></span>';
  var Share2 = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg></span>';
  var CalendarDays = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg></span>';
  var Plus = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span>';
  var Check = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>';
  var Clock = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></span>';
  var Quote = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/></svg></span>';
  var LibraryBig = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="18" x="3" y="3" rx="1"/><path d="M7 3v18"/><path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"/></svg></span>';
  var MoreHorizontal = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg></span>';
  var Heart = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg></span>';
  var BarChart3 = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg></span>';
  var Settings = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg></span>';
  var Mail = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>';
  var BookMarked = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v8l3-3 3 3V2"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg></span>';
  var BookText = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="M8 11h8"/><path d="M8 7h6"/></svg></span>';
  var Globe = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg></span>';
  var RefreshCw = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg></span>';
  var Mic = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/></svg></span>';
  var Star = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg></span>';
  var Download = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/></svg></span>';
  var Image = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg></span>';
  var List = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/></svg></span>';
  var BellRing = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M22 8c0-2.3-.8-4.3-2-6"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/></svg></span>';
  var SlidersHorizontal = '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/></svg></span>';

  // <stdin>
  var iconMap = { home: Home, discover: Compass, reviews: NotebookPen, shelf: LibraryBig, bell: Bell, user: CircleUserRound, next: ChevronRight, back: ChevronLeft, search: Search, save: Bookmark, users: Users, pen: PencilLine, menu: Menu, camera: Camera, close: X, share: Share2, calendar: CalendarDays, plus: Plus, ok: Check, clock: Clock, quote: Quote, more: MoreHorizontal, heart: Heart, stats: BarChart3, settings: Settings, mail: Mail, book: BookOpen, marked: BookMarked, text: BookText, web: Globe, refresh: RefreshCw, mic: Mic, star: Star, download: Download, image: Image, list: List, alarm: BellRing, filter: SlidersHorizontal };
  var $ = (sel2, scope = document) => scope.querySelector(sel2);
  var esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var I = (k) => iconMap[k] || "";
  var btn = (a, label, id = "", style = "btn", icon = "") => '<button type="button" class="'.concat(style, '" data-a="').concat(esc(a), '" data-id="').concat(esc(id), '">').concat(I(icon)).concat(esc(label), "</button>");
  var ib = (a, title, icon, id = "") => '<button type="button" class="iconbtn" data-a="'.concat(esc(a), '" data-id="').concat(esc(id), '" aria-label="').concat(esc(title), '">').concat(I(icon), "</button>");
  var menu = (a, title, icon, id = "") => '<button type="button" class="listbtn" data-a="'.concat(esc(a), '" data-id="').concat(esc(id), '">').concat(I(icon), "<b>").concat(esc(title), '</b><span class="end">').concat(I("next"), "</span></button>");
  var field = (label, name, val = "", type = "text", extra = "") => '<label class="field"><span>'.concat(esc(label), '</span><input type="').concat(type, '" name="').concat(name, '" value="').concat(esc(val), '" ').concat(extra, "></label>");
  var area = (label, name, val = "", required = false) => '<label class="field"><span>'.concat(esc(label), '</span><textarea name="').concat(name, '" rows="3" maxlength="6000" ').concat(required ? "required" : "", ">").concat(esc(val), "</textarea></label>");
  var sel = (label, name, opts, value) => '<label class="field"><span>'.concat(esc(label), '</span><select name="').concat(name, '">').concat(opts.map((x) => {
    const [v, t] = Array.isArray(x) ? x : [x, x];
    return '<option value="'.concat(esc(v), '" ').concat(String(v) === String(value) ? "selected" : "", ">").concat(esc(t), "</option>");
  }).join(""), "</select></label>");
  var check = (name, label, on = false, val = "on") => '<label class="check"><input type="checkbox" name="'.concat(esc(name), '" value="').concat(esc(val), '" ').concat(on ? "checked" : "", ">").concat(esc(label), "</label>");
  var form = (a, body, label = "\uC800\uC7A5", id = "") => '<form data-f="'.concat(a, '" data-id="').concat(esc(id), '">').concat(body, '<div class="primarybar"><button class="btn primary wide" type="submit">').concat(esc(label), "</button></div></form>");
  var panel = (title, body, action = "") => '<section class="panel"><div class="rowtitle"><h2>'.concat(esc(title), "</h2>").concat(action, "</div>").concat(body, "</section>");
  var empty = (t) => '<p class="empty">'.concat(esc(t), "</p>");
  var unique = () => typeof crypto.randomUUID === "function" ? crypto.randomUUID() : Date.now().toString(36) + "-" + Array.from(crypto.getRandomValues(new Uint8Array(9)), (b) => ("0" + b.toString(16)).slice(-2)).join("");
  var day = (date = /* @__PURE__ */ new Date()) => "".concat(date.getFullYear(), "-").concat(("0" + (date.getMonth() + 1)).slice(-2), "-").concat(("0" + date.getDate()).slice(-2));
  var now = () => (/* @__PURE__ */ new Date()).toISOString();
  var num = (v, l = 0, h = 1e6) => Math.min(h, Math.max(l, Number(v) || 0));
  var uniq = (a) => Array.from(new Set(a));
  var split = (v) => uniq(String(v || "").split(/[,，\n]/).map((x) => x.trim()).filter(Boolean));
  var read = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) || d;
    } catch (e) {
      return d;
    }
  };
  var fresh = () => ({ books: {}, shelves: {}, reviews: {}, notes: {}, logs: {}, drafts: {}, collections: {}, loans: {}, profile: { name: "", goal: 12, challenge: 10, font: 16, leading: 1.55, authors: [], genres: [], series: [], alerts: [], top: [], days: [1, 2, 3, 4, 5], time: "20:00", remind: false }, timer: null });
  var storeKey = "readmap-local-v1";
  var db = Object.assign(fresh(), read(storeKey, {}));
  db.profile = Object.assign(fresh().profile, db.profile);
  var auth = read("readmap-account", {});
  var server = window.Readmap ? Readmap.storedServer() : localStorage.getItem("readmap-server") || "";
  var catalog = {};
  var seedDate = "";
  var lastCheck = localStorage.getItem("readmap-checked") || "";
  var ready = false;
  var nav = [{ k: "home", v: {} }];
  var sheetOpen = false;
  var accessBefore = null;
  var notifier = null;
  var syncClock = null;
  var V = {};
  var A = {};
  var F = {};
  var pending = /* @__PURE__ */ new Map();
  var inputHandlers = {};
  var features = { publicReviews: false, accountConnection: false };
  var tabNames = { home: "\uD648", discover: "\uBC1C\uACAC", reviews: "\uB9AC\uBDF0", shelf: "\uC11C\uC7AC" };
  var titles = { home: "\uC77D\uC744\uC9C0\uB3C4", discover: "\uCC45 \uBC1C\uACAC", releases: "\uC2E0\uAC04 \uC18C\uC2DD", calendar: "\uCD9C\uAC04 \uB2EC\uB825", reviews: "\uB9AC\uBDF0", shelf: "\uB0B4 \uC11C\uC7AC", book: "\uCC45 \uC0C1\uC138", write: "\uB9AC\uBDF0 \uC4F0\uAE30", notes: "\uBB38\uC7A5 \uCC45\uAC08\uD53C", record: "\uB3C5\uC11C \uAE30\uB85D", stats: "\uB3C5\uC11C \uACB0\uC0B0", settings: "\uC124\uC815", social: "\uCE5C\uAD6C\uC640 \uD568\uAED8", clubs: "\uB3C5\uC11C\uBAA8\uC784", club: "\uBAA8\uC784", subscriptions: "\uC2E0\uAC04 \uC54C\uB9BC", collection: "\uD14C\uB9C8 \uCC45\uC7A5", loans: "\uB300\uC5EC \uAE30\uB85D", exchange: "\uAD50\uD658 \uC11C\uD3C9", letters: "\uCC45\uD3B8\uC9C0", profile: "\uB3C5\uC790", shared: "\uACF5\uC720", habits: "\uB3C5\uC11C \uBAA9\uD45C", food: "\uB3C5\uC11C \uCDE8\uD5A5" };
  function save(sync = true) {
    localStorage.setItem(storeKey, JSON.stringify(db));
    if (sync && auth.token && typeof scheduleSync === "function") scheduleSync();
  }
  function all(obj) {
    return Object.values(obj || {}).filter((x) => x && !x.deleted);
  }
  function books() {
    return Object.assign({}, catalog, db.books);
  }
  function book(id) {
    return db.books[id] || catalog[id] || null;
  }
  function listBooks() {
    return Object.values(books()).filter((b) => !b.deleted);
  }
  function ownBook(b) {
    if (!b) return;
    db.books[b.id] = Object.assign({}, catalog[b.id], db.books[b.id], b, { updated: now() });
  }
  function touch(coll, id, patch) {
    const previous = db[coll][id] || {};
    let updated = now();
    if (coll === "shelves" && previous.updated >= updated) {
      const prior = Date.parse(previous.updated);
      if (Number.isFinite(prior)) updated = new Date(prior + 1).toISOString();
    }
    db[coll][id] = { ...previous, ...patch, id, updated };
  }
  function remove(coll, id) {
    touch(coll, id, { deleted: true });
    save();
  }
  function showToast(message, action) {
    const toast = $("#toast");
    clearTimeout(notifier);
    toast.textContent = message;
    if (action) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = action.label;
      button.addEventListener("click", action.run, { once: true });
      toast.appendChild(button);
    }
    toast.className = "show";
    notifier = setTimeout(() => {
      toast.className = "";
      toast.textContent = "";
    }, action ? 8e3 : 3e3);
  }
  function render() {
    const state2 = nav[nav.length - 1], k = state2.k, top = Object.keys(tabNames).includes(k);
    $("#bar").innerHTML = '<div class="left">'.concat(k === "home" ? '<div class="brand"><span class="brandmark" aria-hidden="true"></span>\uC77D\uC744\uC9C0\uB3C4</div>' : (top ? "" : ib("back", "\uB4A4\uB85C", "back")) + "<h1>" + esc(titles[k] || "\uC77D\uC744\uC9C0\uB3C4") + "</h1>", '</div><div class="tools">').concat(ib("subscriptions", "\uC2E0\uAC04 \uC54C\uB9BC", "bell")).concat(ib("settings", "\uC124\uC815", "user"), "</div>");
    const group = top ? k : { releases: "discover", calendar: "discover", book: "discover", write: "reviews", social: "reviews", clubs: "reviews", club: "reviews", letters: "reviews", exchange: "reviews", profile: "reviews" }[k] || "shelf";
    $("#nav").innerHTML = Object.entries(tabNames).map(([key, t]) => '<button data-a="tab" data-id="'.concat(key, '" class="').concat(group === key ? "active" : "", '" ').concat(group === key ? 'aria-current="page"' : "", ">").concat(I(key), "<span>").concat(t, "</span></button>")).join("");
    $("#page").innerHTML = V[k] ? V[k](state2.v) : "";
    document.documentElement.style.fontSize = num(db.profile.font, 14, 22) + "px";
    document.documentElement.style.setProperty("--leading", String(num(db.profile.leading, 1.4, 2.2)));
  }
  function go(k, v = {}) {
    closeSheet();
    nav.push({ k, v });
    render();
    window.scrollTo(0, 0);
  }
  function tab(k) {
    closeSheet();
    nav = [{ k, v: {} }];
    render();
    window.scrollTo(0, 0);
  }
  function back() {
    if (sheetOpen) {
      closeSheet();
      return true;
    }
    if (nav.length > 1) {
      nav.pop();
      render();
      return true;
    }
    if (nav[0].k !== "home") {
      tab("home");
      return true;
    }
    return false;
  }
  window.readmapBack = back;
  function sheet(title, body) {
    if (!sheetOpen) accessBefore = document.activeElement;
    sheetOpen = true;
    const l = $("#layer");
    l.hidden = false;
    l.innerHTML = '<section class="sheet" role="dialog" aria-modal="true" aria-label="'.concat(esc(title), '"><div class="rowtitle"><h2>').concat(esc(title), "</h2>").concat(ib("close", "\uB2EB\uAE30", "close"), "</div>").concat(body, "</section>");
    const c = $(".sheet", l);
    c.scrollTop = 0;
    c.setAttribute("tabindex", "-1");
    c.focus();
  }
  function closeSheet() {
    if (!sheetOpen) return;
    $("#layer").hidden = true;
    $("#layer").innerHTML = "";
    sheetOpen = false;
    if (accessBefore && document.contains(accessBefore)) accessBefore.focus();
    accessBefore = null;
  }
  var statusNames = { wish: "\uC77D\uACE0 \uC2F6\uC5B4\uC694", reading: "\uC77D\uB294 \uC911", done: "\uB2E4 \uC77D\uC5C8\uC5B4\uC694", pause: "\uC7A0\uC2DC \uBA48\uCDA4" };
  function cover(b) {
    let src = b && (b.localCover || b.cover) || "";
    if (!/^(art\/c-[\w-]+\.webp|https:\/\/[^ "]+)$/.test(src)) src = "";
    const fallback = '<span class="cover fallback-cover">'.concat(esc(b && b.title || "\uCC45"), "</span>");
    return src ? '<img class="cover" src="'.concat(esc(src), '" loading="lazy" alt="').concat(esc(b.title + " \uD45C\uC9C0"), '">') : fallback;
  }
  function rowBook(b, action = "book", sub = "", endIcon = "next") {
    if (!b) return "";
    return '<button type="button" class="bookline" data-a="'.concat(esc(action), '" data-id="').concat(esc(b.id), '">').concat(cover(b), '<span class="text"><b>').concat(esc(b.title), "</b><small>").concat(esc(sub || [b.author, b.genre].filter(Boolean).join(" \xB7 ")), "</small></span>").concat(I(endIcon), "</button>");
  }
  function toastError(e) {
    showToast(e && e.message ? e.message : "\uC791\uC5C5\uC744 \uB9C8\uCE58\uC9C0 \uBABB\uD588\uC5B4\uC694.");
  }
  function dataForm(f) {
    return Object.fromEntries(new FormData(f).entries());
  }
  if (!Object.fromEntries) Object.fromEntries = (it) => {
    const o = {};
    for (const [k, v] of it) o[k] = v;
    return o;
  };
  window.readmapResult = (id, res) => {
    const p = pending.get(id);
    if (!p) return;
    pending.delete(id);
    clearTimeout(p.timer);
    res.error ? p.reject(new Error(res.error)) : p.resolve(res.value);
  };
  function native(action, data = {}) {
    if (!window.Readmap) return browserBridge(action, data);
    return new Promise((resolve, reject) => {
      const id = unique();
      const t = ["photo", "voice", "export"].includes(action) ? 6e5 : 4e4;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error("\uC751\uB2F5\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694."));
      }, t);
      pending.set(id, { resolve, reject, timer });
      Readmap.run(id, action, JSON.stringify(data));
    });
  }
  async function browserBridge(a, p) {
    if (a === "api") {
      const r = await fetch(server + p.path, { method: p.data ? "POST" : "GET", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + (p.token || "") }, body: p.data ? JSON.stringify(p.data) : void 0 });
      const j = await r.json();
      if (!r.ok) throw Error(j.error || "\uC5F0\uACB0 \uC2E4\uD328");
      return j;
    }
    if (a === "server") {
      localStorage.setItem("readmap-server", p.url);
      return true;
    }
    if (a === "share") {
      if (navigator.share) return navigator.share({ text: p.text });
      await navigator.clipboard.writeText(p.text);
      return true;
    }
    if (a === "open") {
      window.open(p.url, "_blank", "noopener");
      return true;
    }
    if (a === "print") {
      window.print();
      return true;
    }
    if (a === "export") {
      const el = document.createElement("a");
      el.href = "data:" + p.mime + ";base64," + p.data;
      el.download = p.name;
      el.click();
      return true;
    }
    if (["photo", "voice", "search", "releases", "detail"].includes(a)) throw Error("\uC548\uB4DC\uB85C\uC774\uB4DC \uC571\uC5D0\uC11C \uC774\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694.");
    return true;
  }
  async function api(path, data) {
    return native("api", { path: "/api/" + path, token: auth.token || "", ...data === void 0 ? {} : { data } });
  }
  function state() {
    return nav[nav.length - 1].v;
  }
  document.addEventListener("click", async (e) => {
    if (e.target === $("#layer")) {
      closeSheet();
      return;
    }
    const b = e.target.closest("[data-a]");
    if (!b || b.disabled) return;
    try {
      const a = b.dataset.a, id = b.dataset.id || "";
      if (A[a]) await A[a](id, b);
      else if (V[a]) go(a, id ? { id } : {});
    } catch (err) {
      toastError(err);
    }
  });
  document.addEventListener("submit", async (e) => {
    const f = e.target.closest("form[data-f]");
    if (!f) return;
    e.preventDefault();
    const button = f.querySelector("[type=submit]");
    if (button && button.disabled) return;
    if (button) button.disabled = true;
    try {
      await F[f.dataset.f](dataForm(f), f.dataset.id || "", f);
    } catch (err) {
      toastError(err);
    } finally {
      if (button) button.disabled = false;
    }
  });
  document.addEventListener("input", (e) => {
    const f = e.target.closest("form[data-f]");
    if (f && inputHandlers[f.dataset.f]) inputHandlers[f.dataset.f](f);
  });
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName === "IMG" && img.classList.contains("cover")) {
      const span = document.createElement("span");
      span.className = "cover fallback-cover";
      span.textContent = img.alt.replace(/ 표지$/, "");
      img.replaceWith(span);
    }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") back();
  });
  Object.assign(A, { back, close: closeSheet, tab, book: (id) => go("book", { id }), openSource: (id) => {
    const b = book(id);
    if (b && b.source) return native("open", { url: b.source });
  } });
  var refreshing;
  async function refreshReleases(manual = false) {
    if (refreshing) return refreshing;
    refreshing = (async () => {
      try {
        const rows = await native("releases");
        if (!rows.length) throw Error("\uBAA9\uB85D\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC694.");
        for (const b of rows) {
          const old = catalog[b.id] || {};
          catalog[b.id] = Object.assign({}, old, b, { release: (old.release || "").length === 10 ? old.release : b.release, pages: old.pages || b.pages || 0 });
        }
        lastCheck = now();
        localStorage.setItem("readmap-checked", lastCheck);
        localStorage.setItem("readmap-feed", JSON.stringify(Object.fromEntries(Object.entries(catalog).filter(([, b]) => b.listed))));
        if (manual || ["home", "releases", "calendar", "discover"].includes(nav[nav.length - 1].k) && !sheetOpen && !document.activeElement.matches("input,textarea,select")) render();
        if (manual) showToast("\uC2E0\uAC04 \uBAA9\uB85D\uC744 \uAC31\uC2E0\uD588\uC5B4\uC694.");
      } catch (e) {
        if (manual) showToast("\uC2E0\uAC04\uC744 \uAC31\uC2E0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC800\uC7A5\uB41C \uBAA9\uB85D\uC744 \uD45C\uC2DC\uD574\uC694.");
      } finally {
        refreshing = null;
      }
    })();
    return refreshing;
  }
  async function boot() {
    const res = await fetch("catalog.json");
    const seed = await res.json();
    seedDate = seed.checked;
    for (const b of searchCache) if (b && b.id && b.title) catalog[b.id] = b;
    for (const b of [...seed.books, ...seed.backlist || []]) catalog[b.id] = { ...catalog[b.id], ...b };
    for (const b of Object.values(read("readmap-feed", {}))) if (b && b.id) catalog[b.id] = { ...catalog[b.id], ...b };
    const r = window.Readmap ? Readmap.startRoute() : "home";
    nav = [{ k: V[r] ? r : "home", v: {} }];
    ready = true;
    render();
    widget();
    if (window.Readmap && (!lastCheck || Date.now() - Date.parse(lastCheck) > 864e5)) setTimeout(() => refreshReleases(), 1400);
    if (auth.token && server) scheduleSync();
  }
  window.openReadmapRoute = (k) => {
    if (ready && V[k]) tab(k);
  };
  A.refresh = () => refreshReleases(true);
  function widget() {
    const rec = all(db.shelves).filter((x) => x.status === "reading").sort((a, b2) => b2.updated.localeCompare(a.updated))[0], b = rec && book(rec.id);
    native("widget", { title: b ? b.title : "\uC77D\uB294 \uCC45 \uACE0\uB974\uAE30", progress: b ? progressText(b, rec) : "\uB0B4 \uC11C\uC7AC \uC5F4\uAE30" }).catch(() => {
    });
  }
  function progressText(b, s) {
    const total = s && s.total || b.pages || 0, p = s && s.page || 0;
    return total ? "".concat(p, " / ").concat(total, "\uCABD \xB7 ").concat(num(Math.round(100 * p / total), 0, 100), "%") : "".concat(p, "\uCABD\uAE4C\uC9C0 \uC77D\uC74C");
  }
  function applyNotices() {
    const p = db.profile;
    return native("schedule", { authors: p.authors, genres: p.genres, series: p.series, remind: p.remind, days: p.days, time: p.time, wants: p.alerts.map(book).filter(Boolean).map((b) => ({ id: b.id, title: b.title, release: b.release })) });
  }
  var newest = () => Object.values(catalog).filter((b) => b.listed).sort((a, b) => b.listed.localeCompare(a.listed));
  function shelfDismissed(id) {
    return !!(db.shelves[id] && db.shelves[id].deleted);
  }
  function recommend(mood = "") {
    const fav = all(db.reviews).filter((r) => r.stars >= 4).map((r) => book(r.bookId)).filter(Boolean), freq = {};
    for (const b of fav) freq[b.genre] = (freq[b.genre] || 0) + 1;
    const map = { "\uC794\uC794\uD55C": ["\uC5D0\uC138\uC774", "\uC2DC", "\uC778\uBB38"], "\uBAB0\uC785\uB418\uB294": ["\uC18C\uC124", "\uB9CC\uD654", "\uC7A5\uB974"], "\uC0C8\uB85C\uC6B4": ["\uACFC\uD559", "\uC0AC\uD68C", "\uACBD\uC81C", "\uC608\uC220"], "\uB530\uB73B\uD55C": ["\uC5D0\uC138\uC774", "\uC5B4\uB9B0\uC774", "\uC88B\uC740\uBD80\uBAA8"] };
    return listBooks().filter((b) => !shelfDismissed(b.id) && (!(db.shelves[b.id] || {}).status || db.shelves[b.id].status === "wish")).map((b) => {
      const keywords = map[mood] || [];
      const moodMatch = keywords.some((x) => (b.genre || "").includes(x));
      const n = freq[b.genre] || 0;
      return { b, score: (moodMatch ? 40 : 0) + n * 5 + (db.profile.genres.includes(b.genre) ? 3 : 0), reason: moodMatch ? mood + " \uBD84\uC704\uAE30\uB85C \uACE0\uB978 " + b.genre : n ? "\uB192\uC740 \uBCC4\uC810\uC744 \uC900 " + b.genre + " \uBD84\uC57C" : db.profile.genres.includes(b.genre) ? "\uAD6C\uB3C5\uD55C " + b.genre + " \uBD84\uC57C" : b.listed ? "\uC0C8\uB85C \uB4F1\uB85D\uB41C " + (b.genre || "\uB3C4\uC11C") : [b.publisher, b.release].filter(Boolean).join(" \xB7 ") };
    }).sort((x, y) => y.score - x.score || String(y.b.listed || "").localeCompare(String(x.b.listed || "")));
  }
  V.home = () => {
    const s = all(db.shelves).filter((x) => x.status === "reading").sort((a, b2) => b2.updated.localeCompare(a.updated))[0], b = s && book(s.id), recent = newest();
    const display = recent.filter((x) => x.cover || x.localCover).slice(0, 3);
    const pickIds = ["isbn-9791160784398", "isbn-9788965968689", "isbn-9791112364920"];
    const excluded = new Set(display.map((x) => x.id)), fallbackPicks = [...pickIds, ...recent.filter((x) => !excluded.has(x.id)).map((x) => x.id)];
    const showcased = uniq([...all(db.shelves).map((x) => x.id), ...fallbackPicks]).filter((id) => !shelfDismissed(id)).map(book).filter((x) => x && (x.localCover || x.cover)).slice(0, 3);
    const featured = b || [book("isbn-9788932046006"), ...recent].find((candidate) => candidate && !shelfDismissed(candidate.id)), shown = new Set([...showcased, ...display, featured].filter(Boolean).map((x) => x.id));
    return '<div class="heroStage"><img class="shelfArt" src="art/shelf.webp" alt=""><div class="heroCovers">'.concat(showcased.map((x) => '<button type="button" data-a="book" data-id="'.concat(esc(x.id), '" aria-label="').concat(esc(x.title), ' \uC5F4\uAE30">').concat(cover(x), "</button>")).join(""), '</div></div><section class="current">').concat(featured ? '<button class="feature-cover" data-a="book" data-id="' + esc(featured.id) + '" aria-label="' + esc(featured.title) + ' \uC5F4\uAE30">' + cover(featured) + "</button>" : "", "<div><small>").concat(b ? "\uC77D\uB294 \uC911" : "\uCC45\uC7A5\uC5D0\uC11C \uACE8\uB77C\uBCF8 \uD55C \uAD8C", "</small><h1>").concat(esc(featured ? featured.title : "\uC5B4\uB5A4 \uCC45\uC744 \uC77D\uACE0 \uC788\uB098\uC694?"), "</h1>").concat(b ? '<small class="muted">' + esc(progressText(b, s)) + '</small><div class="progress"><i style="width:' + num(100 * (s.page || 0) / (s.total || b.pages || 1), 0, 100) + '%"></i></div>' : '<span class="muted">' + esc(featured && featured.author || "") + "</span>", '<div class="actions">').concat(b ? btn("write", "\uB9AC\uBDF0 \uC4F0\uAE30", b.id, "btn primary", "pen") + btn("progress", "\uC9C4\uB3C4", b.id, "btn small") : featured ? btn("setReading", "\uC77D\uAE30 \uC2DC\uC791", featured.id, "btn primary", "book") + btn("write", "\uB9AC\uBDF0 \uC4F0\uAE30", featured.id, "btn small", "pen") : btn("pickReading", "\uC77D\uB294 \uCC45 \uB2F4\uAE30", "", "btn primary", "plus"), "</div></div></section>\n ").concat(panel("\uC0C8\uB85C \uB098\uC628 \uCC45", '<div class="shelf-books">'.concat(display.map((b2) => '<button data-a="book" data-id="'.concat(esc(b2.id), '" aria-label="').concat(esc(b2.title), '">').concat(cover(b2), "</button>")).join(""), "</div>"), ib("releases", "\uC2E0\uAC04 \uC804\uCCB4 \uBCF4\uAE30", "next")), '\n <button class="friendbar" data-a="social">').concat(I("users"), ' \uCE5C\uAD6C\uC5D0\uAC8C \uCD94\uCC9C <span class="last">').concat(I("next"), "</span></button>\n ").concat(panel("\uB2E4\uC74C\uC5D0 \uC77D\uC744 \uCC45", recommend().filter((x) => !shown.has(x.b.id)).slice(0, 2).map((x) => rowBook(x.b, "book", x.reason)).join(""), ib("discover", "\uCC45 \uBC1C\uACAC", "next")));
  };
  function bookQuery() {
    return { q: "", remote: [], pending: false, failed: false, request: 0, timer: null, page: 0, more: false, provider: "" };
  }
  var discover = Object.assign(bookQuery(), { mood: "" });
  var searchRequests = /* @__PURE__ */ new Map();
  var searchCacheKey = "readmap-book-search-v1";
  var searchCache = read(searchCacheKey, []);
  if (!Array.isArray(searchCache)) searchCache = [];
  function compactText(text) {
    return String(text || "").normalize("NFKC").toLowerCase().replace(/[\s.,·:()\[\]{}"'_\-‐‑‒–—]/g, "");
  }
  function queryIsbn(value) {
    const raw = compactText(String(value).replace(/^\s*isbn(?:[- ]?1[03])?\s*[:：]?\s*/i, "")).toUpperCase();
    if (/^97[89]\d{10}$/.test(raw)) return raw;
    if (!/^\d{9}[\dX]$/.test(raw)) return "";
    let check2 = 0;
    for (let i = 0; i < 10; i++) check2 += (10 - i) * (raw[i] === "X" ? 10 : Number(raw[i]));
    if (check2 % 11) return "";
    const base = "978" + raw.slice(0, 9);
    let sum = 0;
    for (let i = 0; i < 12; i++) sum += Number(base[i]) * (i % 2 ? 3 : 1);
    return base + (10 - sum % 10) % 10;
  }
  function rankBooks(query, remote) {
    const needle = compactText(query), isbn = queryIsbn(query);
    if (!needle) return remote.map(book).filter(Boolean);
    const tokens = query.trim().split(/\s+/).map(compactText).filter(Boolean);
    const online = new Set(remote);
    const ids = uniq([...remote, ...listBooks().map((b) => b.id)]);
    return ids.map((id, index) => {
      const b = book(id);
      if (!b || b.deleted) return null;
      const title = compactText(b.title), author = compactText(b.author);
      const fields = [title, author, compactText(b.publisher), compactText(b.series), compactText(b.isbn)];
      let rank = 8;
      if (isbn && queryIsbn(b.isbn) === isbn) rank = 0;
      else if (title === needle) rank = 1;
      else if (title.startsWith(needle)) rank = 2;
      else if (author === needle || author.startsWith(needle)) rank = 3;
      else if (title.includes(needle)) rank = 4;
      else if (fields.some((field2) => field2.includes(needle))) rank = 5;
      else if (tokens.length && tokens.every((word) => fields.some((field2) => field2.includes(word)))) rank = 6;
      else if (!online.has(id)) return null;
      return { b, rank, index };
    }).filter(Boolean).sort((a, b) => a.rank - b.rank || a.index - b.index).map((x) => x.b);
  }
  function editionSource(url) {
    const match = String(url || "").match(/^https?:\/\/(?:www\.)?aladin\.co\.kr\/(?:shop\/wproduct|m\/mproduct)\.aspx\?itemid=(\d+)/i);
    return match ? "aladin-" + match[1] : url || "";
  }
  function keepSearchBooks(rows) {
    const byIsbn = /* @__PURE__ */ new Map(), bySource = /* @__PURE__ */ new Map();
    for (const b of listBooks()) {
      const isbn = queryIsbn(b.isbn);
      if (isbn) byIsbn.set(isbn, b.id);
      if (b.source) bySource.set(editionSource(b.source), b.id);
    }
    const found = [];
    let enrichedShelf = false;
    for (const row of rows) {
      if (!row || !row.id || !row.title) continue;
      const isbn = queryIsbn(row.isbn);
      const id = byIsbn.get(isbn) || bySource.get(editionSource(row.source)) || row.id;
      const previous = book(id) || {};
      const merged = { ...row, ...previous, id };
      for (const field2 of ["isbn", "cover", "source", "publisher", "release", "author", "genre", "pages"]) {
        if (!merged[field2] && row[field2]) merged[field2] = row[field2];
        if (db.books[id] && !db.books[id][field2] && merged[field2]) {
          db.books[id][field2] = merged[field2];
          enrichedShelf = true;
        }
      }
      catalog[id] = merged;
      if (isbn) byIsbn.set(isbn, id);
      if (row.source) bySource.set(editionSource(row.source), id);
      found.push({ ...row, id });
    }
    if (enrichedShelf) save(false);
    if (found.length) {
      const ids = new Set(found.map((b) => b.id));
      searchCache = [...found, ...searchCache.filter((b) => !ids.has(b.id))].slice(0, 240);
      try {
        localStorage.setItem(searchCacheKey, JSON.stringify(searchCache));
      } catch (e) {
      }
    }
    return uniq(found.map((b) => b.id));
  }
  function lookupBooks(q, page = 1, provider = "") {
    const key = JSON.stringify([q.normalize("NFKC").trim().toLowerCase(), page, provider]);
    if (!searchRequests.has(key)) {
      const work = native("search", { q, page, provider }).then((data) => ({ ids: keepSearchBooks(data.books), more: !!data.more, provider: data.provider }));
      searchRequests.set(key, work);
      work.then(() => searchRequests.delete(key), () => searchRequests.delete(key));
    }
    return searchRequests.get(key);
  }
  function searchBooks(state2, value, repaint, delay = 0) {
    const q = value.trim();
    clearTimeout(state2.timer);
    const stamp = ++state2.request;
    Object.assign(state2, { q, remote: [], pending: !!q, failed: false, timer: null, page: 0, more: false, provider: "" });
    repaint();
    if (!q) return;
    const run = async () => {
      try {
        const first = await lookupBooks(q);
        if (state2.request === stamp) Object.assign(state2, { remote: first.ids, more: first.more, provider: first.provider, page: 1 });
      } catch (e) {
        if (state2.request === stamp) state2.failed = true;
      } finally {
        if (state2.request === stamp) {
          state2.pending = false;
          repaint();
        }
      }
    };
    if (delay) state2.timer = setTimeout(run, delay);
    else return run();
  }
  async function moreBooks(state2, repaint) {
    if (state2.pending || !state2.more) return;
    const stamp = state2.request, page = state2.page + 1;
    state2.pending = true;
    state2.failed = false;
    repaint();
    try {
      const next = await lookupBooks(state2.q, page, state2.provider);
      if (state2.request !== stamp) return;
      const allIds = uniq([...state2.remote, ...next.ids]);
      state2.more = next.more && allIds.length > state2.remote.length;
      state2.remote = allIds;
      state2.page = page;
    } catch (e) {
      if (state2.request === stamp) state2.failed = true;
    } finally {
      if (state2.request === stamp) {
        state2.pending = false;
        repaint();
      }
    }
  }
  function resultList(state2, action, limit) {
    const rows = rankBooks(state2.q, state2.remote);
    let note = "";
    if (state2.pending) note = "\uC628\uB77C\uC778 \uC11C\uC810\uC5D0\uC11C\uB3C4 \uCC3E\uACE0 \uC788\uC5B4\uC694.";
    else if (state2.failed) note = rows.length ? "\uC800\uC7A5\uB41C \uACB0\uACFC\uB97C \uD45C\uC2DC\uD588\uC5B4\uC694. \uC628\uB77C\uC778 \uACB0\uACFC\uB294 \uAC80\uC0C9\uC744 \uB20C\uB7EC \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694." : "\uC628\uB77C\uC778 \uC11C\uC810\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC5F0\uACB0 \uD6C4 \uAC80\uC0C9\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.";
    else if (!rows.length) note = "\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC5B4\uC694. \uC81C\uBAA9 \uC77C\uBD80\uB098 \uC800\uC790\uBA85, ISBN\uC73C\uB85C \uB2E4\uC2DC \uCC3E\uC544\uBCF4\uC138\uC694.";
    return rows.slice(0, limit * Math.max(1, state2.page)).map((b) => rowBook(b, action, [b.author, b.publisher, b.release].filter(Boolean).join(" \xB7 "))).join("") + (note ? '<p class="hint" role="status">' + esc(note) + "</p>" : "") + (state2.more && !state2.pending ? '<button type="button" class="btn small" data-search-more>\uAC80\uC0C9 \uACB0\uACFC \uB354 \uBCF4\uAE30</button>' : "");
  }
  function discoveryResults() {
    if (discover.q) return panel("\uAC80\uC0C9 \uACB0\uACFC", resultList(discover, "book", 70));
    return panel("\uC624\uB298\uC740 \uC5B4\uB5A4 \uCC45\uC774 \uB04C\uB9AC\uB098\uC694?", '<div class="chips">'.concat(["\uC794\uC794\uD55C", "\uBAB0\uC785\uB418\uB294", "\uB530\uB73B\uD55C", "\uC0C8\uB85C\uC6B4"].map((m) => btn("mood", m, m, "chip " + (discover.mood === m ? "on" : ""))).join(""), "</div>").concat(recommend(discover.mood).slice(0, 8).map((x) => rowBook(x.b, "book", x.reason)).join("")));
  }
  function drawDiscoveryResults() {
    const target = $("#discover-results");
    if (target) target.innerHTML = discoveryResults();
  }
  V.discover = () => '<form class="searchbar" data-f="search">'.concat(I("search"), '<input name="q" value="').concat(esc(discover.q), '" maxlength="220" type="search" enterkeyhint="search" aria-label="\uCC45 \uC81C\uBAA9\xB7\uC800\uC790\xB7ISBN" placeholder="\uC81C\uBAA9, \uC800\uC790, ISBN"><button class="btn small" type="submit">\uAC80\uC0C9</button></form>\n <div class="actions">').concat(btn("scan", "ISBN \uCD2C\uC601", "", "btn small", "camera")).concat(btn("manual", "\uC9C1\uC811 \uB4F1\uB85D", "", "btn small", "plus")).concat(btn("calendar", "\uCD9C\uAC04 \uB2EC\uB825", "", "btn small", "calendar"), '</div>\n <div id="discover-results">').concat(discoveryResults(), "</div>");
  function onDiscoveryInput(e) {
    if (!e.isComposing && e.target.matches('form[data-f="search"] input[name="q"]')) {
      searchBooks(discover, e.target.value, drawDiscoveryResults, 650);
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("#discover-results [data-search-more]")) moreBooks(discover, drawDiscoveryResults);
  });
  document.addEventListener("input", onDiscoveryInput);
  document.addEventListener("compositionend", onDiscoveryInput);
  A.mood = (id) => {
    discover.mood = id;
    searchBooks(discover, "", drawDiscoveryResults);
  };
  F.search = (d) => {
    const input = $('form[data-f="search"] input[name="q"]');
    if (input && input.value !== d.q) input.value = d.q;
    return searchBooks(discover, d.q, drawDiscoveryResults);
  };
  A.scan = () => photoChoice("isbn");
  function photoChoice(mode) {
    sheet(mode === "isbn" ? "ISBN \uBC14\uCF54\uB4DC \uC77D\uAE30" : "\uC0AC\uC9C4\uC5D0\uC11C \uBB38\uC7A5 \uC77D\uAE30", '<div class="actions">'.concat(btn("photoGo", "\uCE74\uBA54\uB77C \uCD2C\uC601", mode + "|1", "btn primary", "camera")).concat(btn("photoGo", "\uC0AC\uC9C4 \uC120\uD0DD", mode + "|0", "btn", "image"), "</div>"));
  }
  A.photoGo = async (id) => {
    const [mode, src] = id.split("|");
    let result = await native("photo", { mode, camera: src === "1" });
    closeSheet();
    if (mode === "isbn") {
      tab("discover");
      await F.search({ q: result });
    } else {
      noteEditor(pendingNoteBook, result);
    }
  };
  function pick(title, next) {
    const initial = uniq([...all(db.shelves).map((x) => x.id), ...newest().slice(0, 16).map((b) => b.id)]);
    const state2 = bookQuery();
    sheet(title, '<form class="searchbar" id="picker-form">'.concat(I("search"), '<input type="search" id="pickerq" maxlength="220" enterkeyhint="search" placeholder="\uC81C\uBAA9, \uC800\uC790, ISBN" aria-label="\uCC45 \uCC3E\uAE30"><button class="btn small" type="submit">\uAC80\uC0C9</button></form><div id="picklist"></div>'));
    const input = $("#pickerq"), list = $("#picklist");
    const draw = () => {
      if (!input.isConnected) return;
      list.innerHTML = state2.q ? resultList(state2, next, 45) : initial.map((id) => rowBook(book(id), next)).join("");
    };
    function handleInput(e) {
      if (!e.isComposing) searchBooks(state2, input.value, draw, 650);
    }
    list.addEventListener("click", (e) => {
      if (e.target.closest("[data-search-more]")) moreBooks(state2, draw);
    });
    input.addEventListener("input", handleInput);
    input.addEventListener("compositionend", handleInput);
    $("#picker-form").onsubmit = (e) => {
      e.preventDefault();
      searchBooks(state2, input.value, draw);
    };
    draw();
  }
  A.pickReading = () => pick("\uC77D\uB294 \uCC45 \uB2F4\uAE30", "setReading");
  A.chooseReview = () => pick("\uB9AC\uBDF0\uB97C \uC4F8 \uCC45", "write");
  A.write = (id) => id ? go("write", { id }) : A.chooseReview();
  A.setReading = (id) => setStatus(id, "reading");
  function setStatus(id, status) {
    const b = book(id);
    if (!b) return;
    ownBook(b);
    const current = db.shelves[id] || {};
    const date = day();
    let cycles2 = (current.cycles || []).slice();
    if (status === "done" && current.status !== "done") cycles2.push({ date, pages: current.total || b.pages || current.page || 0 });
    const patch = { ...current, status, deleted: false, cycles: cycles2, page: status === "done" ? current.total || b.pages || current.page || 0 : current.page || 0, total: current.total || b.pages || 0 };
    if (current.status === "done" && status === "reading") patch.page = 0;
    touch("shelves", id, patch);
    save();
    widget();
    closeSheet();
    render();
    showToast(statusNames[status] + "\uC5D0 \uB2F4\uC558\uC5B4\uC694.");
  }
  A.status = (id) => {
    const entry = db.shelves[id];
    const inShelf = !!entry && !entry.deleted;
    const options = Object.entries(statusNames).map(
      ([key, label]) => menu("setStatus", label, inShelf && entry.status === key ? "ok" : "book", id + "|" + key)
    ).join("");
    const dismiss = inShelf ? '<button type="button" class="listbtn shelf-dismiss" data-a="dismissShelf" data-id="'.concat(esc(id), '">').concat(I("close"), "<span><b>\uC77D\uACE0 \uC2F6\uC9C0 \uC54A\uC74C</b><small>\uC11C\uC7AC\uC5D0\uC11C \uBE7C\uAE30</small></span></button>") : "";
    sheet(inShelf ? book(id).title : "\uB0B4 \uC11C\uC7AC\uC5D0 \uB2F4\uAE30", options + dismiss);
  };
  A.setStatus = (id) => {
    const [k, s] = id.split("|");
    setStatus(k, s);
  };
  A.dismissShelf = (id) => {
    const entry = db.shelves[id];
    if (!entry || entry.deleted) {
      closeSheet();
      render();
      return;
    }
    remove("shelves", id);
    const removed = db.shelves[id];
    closeSheet();
    render();
    widget();
    showToast("\uC11C\uC7AC\uC5D0\uC11C \uBE90\uC5B4\uC694.", { label: "\uB418\uB3CC\uB9AC\uAE30", run: () => {
      if (db.shelves[id] !== removed) return;
      touch("shelves", id, { deleted: false });
      save();
      render();
      widget();
      showToast("\uC6D0\uB798 \uC0C1\uD0DC\uB85C \uC11C\uC7AC\uC5D0 \uB2E4\uC2DC \uB2F4\uC558\uC5B4\uC694.");
    } });
  };
  A.manual = (id = "") => {
    const b = book(id) || {};
    sheet("\uB3C4\uC11C \uC815\uBCF4 \uC785\uB825", form("manual", field("\uCC45 \uC81C\uBAA9", "title", b.title, "text", 'required maxlength="220"') + field("\uC800\uC790", "author", b.author) + field("ISBN", "isbn", b.isbn) + field("\uC7A5\uB974", "genre", b.genre) + field("\uCD9C\uD310\uC0AC \xB7 \uBC88\uC5ED\uC790", "publisher", b.publisher) + field("\uCD9C\uAC04\uC77C", "release", (b.release || "").length === 10 ? b.release : "", "date") + field("\uC804\uCCB4 \uD398\uC774\uC9C0", "pages", b.pages || "", "number", 'min="1"') + field("\uC2DC\uB9AC\uC988 \uC774\uB984", "series", b.series) + field("\uC2DC\uB9AC\uC988 \uAD8C\uC218", "volume", b.volume || "", "number", 'min="0"') + area("\uC18C\uAC1C", "summary", b.summary), "\uC800\uC7A5", id));
  };
  F.manual = async (d, id) => {
    if (!d.title.trim()) throw Error("\uC81C\uBAA9\uC744 \uC785\uB825\uD574 \uC8FC\uC138\uC694.");
    const isbn = d.isbn.trim().replace(/-/g, "");
    if (isbn && !/^(\d{13}|\d{9}[\dXx])$/.test(isbn)) throw Error("ISBN\uC740 10\uC790\uB9AC \uB610\uB294 13\uC790\uB9AC\uC608\uC694.");
    const key = id || (isbn ? "isbn-" + isbn : "my-" + unique());
    ownBook({ ...book(key), ...d, id: key, isbn, pages: num(d.pages), volume: num(d.volume), provider: (book(key) || {}).provider || "\uC9C1\uC811 \uB4F1\uB85D" });
    save();
    closeSheet();
    go("book", { id: key });
    if (isbn && !book(key).cover) {
      try {
        const found = await native("search", { q: isbn }), hit = found.find((x) => queryIsbn(x.isbn) === queryIsbn(isbn) && x.cover);
        if (hit) {
          const mine = book(key);
          ownBook({ ...mine, cover: hit.cover, source: mine.source || hit.source });
          save();
          if (nav[nav.length - 1].k === "book" && state().id === key && !sheetOpen) render();
        }
      } catch (e) {
      }
    }
  };
  var releaseFilter = "";
  V.releases = () => {
    const rows = newest();
    const genres = uniq(rows.map((b) => b.genre));
    const fit = rows.filter((b) => !releaseFilter || b.genre === releaseFilter);
    return panel("\uC0C8\uB85C \uB098\uC628 \uAD6D\uB0B4\uB3C4\uC11C", '<p class="hint">\uC54C\uB77C\uB518 \uC2E0\uAC04 \uB4F1\uB85D\uC21C \xB7 '.concat(esc((lastCheck || seedDate).slice(0, 10)), ' \uD655\uC778</p><div class="actions">').concat(btn("refresh", "\uC0C8\uB85C\uACE0\uCE68", "", "btn small", "refresh")).concat(btn("subscriptions", "\uAD6C\uB3C5 \uC124\uC815", "", "btn small", "bell")).concat(btn("calendar", "\uCD9C\uAC04 \uB2EC\uB825", "", "btn small", "calendar"), "</div>").concat(sel("\uBD84\uC57C", "genre", [["", "\uC804\uCCB4"], ...genres], releaseFilter).replace("<select ", '<select id="releaseGenre" ')).concat(fit.slice(0, state().limit || 24).map((b) => rowBook(b)).join("")).concat(fit.length > (state().limit || 24) ? btn("moreReleases", "\uB354 \uBCF4\uAE30", "", "btn wide") : ""));
  };
  document.addEventListener("change", (e) => {
    if (e.target.id === "releaseGenre") {
      releaseFilter = e.target.value;
      state().limit = 24;
      render();
    }
  });
  A.moreReleases = () => {
    state().limit = (state().limit || 24) + 30;
    render();
  };
  var calendarDate = day();
  var calendarPicked = day();
  function calendarHTML(month, dates, selected, action, move) {
    const d = /* @__PURE__ */ new Date(month.slice(0, 7) + "-01T12:00:00"), yr = d.getFullYear(), mo = d.getMonth(), count = new Date(yr, mo + 1, 0).getDate();
    let cells = "";
    for (let k = 0; k < d.getDay(); k++) cells += "<span></span>";
    for (let n = 1; n <= count; n++) {
      const date = day(new Date(yr, mo, n, 12));
      cells += btn(action, String(n), date, (dates.has(date) ? "marked " : "") + (selected === date ? "selected" : ""));
    }
    return '<div class="rowtitle">'.concat(ib(move, "\uC774\uC804 \uB2EC", "back", "-1"), "<b>").concat(yr, "\uB144 ").concat(mo + 1, "\uC6D4</b>").concat(ib(move, "\uB2E4\uC74C \uB2EC", "next", "1"), '</div><div class="calendar">').concat("\uC77C\uC6D4\uD654\uC218\uBAA9\uAE08\uD1A0".split("").map((x) => "<span>" + x + "</span>").join("")).concat(cells, "</div>");
  }
  function shiftMonth(date, steps) {
    const d = /* @__PURE__ */ new Date(date.slice(0, 7) + "-01T12:00:00");
    d.setMonth(d.getMonth() + Number(steps));
    return day(d);
  }
  A.calMonth = (id) => {
    calendarDate = shiftMonth(calendarDate, id);
    calendarPicked = calendarDate;
    render();
  };
  A.calPick = (id) => {
    calendarPicked = id;
    render();
  };
  V.calendar = () => {
    const bs = listBooks().filter((b) => (b.release || "").length === 10), set = new Set(bs.map((b) => b.release));
    return panel("\uCD9C\uAC04\uC77C", calendarHTML(calendarDate, set, calendarPicked, "calPick", "calMonth") + '<p class="hint">\uCD9C\uAC04\uC77C\uC774 \uD655\uC778\uB41C \uB3C4\uC11C\uB97C \uD45C\uC2DC\uD574\uC694.</p>') + panel(calendarPicked.replace(/-/g, ".") + " \uCD9C\uAC04", bs.filter((b) => b.release === calendarPicked).map((b) => rowBook(b)).join("") || empty("\uC774 \uB0A0\uC9DC\uC5D0 \uB4F1\uB85D\uB41C \uB3C4\uC11C\uAC00 \uC5C6\uC5B4\uC694.")) + panel("\uB2E4\uAC00\uC624\uB294 \uCD9C\uAC04", bs.filter((b) => b.release >= day()).sort((x, y) => x.release.localeCompare(y.release)).slice(0, 12).map((b) => rowBook(b, "book", b.release)).join("") || empty("\uCD9C\uAC04 \uC608\uC815\uC77C\uC774 \uD655\uC778\uB418\uBA74 \uC5EC\uAE30\uC5D0 \uD45C\uC2DC\uB3FC\uC694."));
  };
  A.book = async (id) => {
    const b = book(id);
    if (!b) return;
    go("book", { id });
    if (b.source && b.provider === "\uC54C\uB77C\uB518" && (!b.pages || (b.release || "").length !== 10)) {
      try {
        const d = await native("detail", { url: b.source });
        if (d.release || d.pages) {
          const next = { ...b, release: d.release || b.release, pages: d.pages || b.pages };
          catalog[id] = next;
          if (db.books[id]) ownBook(next);
          if (nav[nav.length - 1].k === "book" && state().id === id && !sheetOpen) render();
        }
      } catch (e) {
      }
    }
  };
  function reviewCard(r, local = true) {
    const b = book(r.bookId) || r.book || {};
    return '<article class="linecard"><div class="rowtitle"><b>'.concat(esc(b.title || r.title || "\uB9AC\uBDF0"), '</b><span class="score">\u2605 ').concat(num(r.stars, 0, 5), "</span></div><small>").concat(esc(local ? db.profile.name || "\uB098" : r.name || "\uB3C5\uC790"), " \xB7 ").concat(esc((r.date || r.updated || "").slice(0, 10)), '</small><p class="content">').concat(esc(r.line), "</p>").concat(r.body ? r.spoiler ? '<details><summary>\uC2A4\uD3EC\uC77C\uB7EC \uD3BC\uCE58\uAE30</summary><p class="content">' + esc(r.body) + "</p></details>" : '<p class="content">' + esc(r.body) + "</p>" : "").concat(r.recommend ? '<p class="hint">\uC774\uB7F0 \uBD84\uAED8 \uCD94\uCC9C \xB7 ' + esc(r.recommend) + "</p>" : "", '<div class="actions">').concat(local ? btn("editReview", "\uC218\uC815", r.id, "btn small") + btn("shareReview", features.publicReviews ? "\uACF5\uC720" : "\uCE74\uB4DC \uACF5\uC720", r.id, "btn small", "share") : btn("feedActions", "\uACF5\uAC10\xB7\uB313\uAE00", r.id, "btn small", "heart"), "</div></article>");
  }
  V.book = ({ id }) => {
    const b = book(id);
    if (!b) return empty("\uB3C4\uC11C\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC5B4\uC694.");
    const s = db.shelves[id] && !db.shelves[id].deleted ? db.shelves[id] : null;
    const reviews = all(db.reviews).filter((r) => r.bookId === id);
    const notes = all(db.notes).filter((x) => x.bookId === id);
    return panel("", '<div class="bookhead">'.concat(cover(b), "<div><small>").concat(esc(b.genre || "\uB3C4\uC11C"), "</small><h1>").concat(esc(b.title), "</h1><p>").concat(esc(b.author || "\uC800\uC790 \uBBF8\uB4F1\uB85D"), "</p><small>").concat(esc([b.publisher, b.release, b.pages ? b.pages + "\uCABD" : ""].filter(Boolean).join(" \xB7 ")), '</small></div></div><p class="content">').concat(esc(b.summary || ""), "</p><small>").concat(esc(b.provider || "\uB3C4\uC11C \uC815\uBCF4")).concat(b.isbn ? " \xB7 ISBN " + esc(b.isbn) : "", '</small><div class="actions">').concat(btn("status", s ? statusNames[s.status] : "\uB0B4 \uC11C\uC7AC\uC5D0 \uB2F4\uAE30", id, "btn butter", "save")).concat(btn("write", "\uB9AC\uBDF0 \uC4F0\uAE30", id, "btn primary", "pen")).concat(btn("shareBook", "\uCE5C\uAD6C\uC5D0\uAC8C \uCD94\uCC9C", id, "btn", "share"), "</div>")) + panel("\uC774 \uCC45\uC73C\uB85C", '<div class="grid2">'.concat([["progress", "\uC9C4\uB3C4 \uAE30\uB85D", "clock"], ["note", "\uBB38\uC7A5 \uC800\uC7A5", "quote"], ["alertBook", db.profile.alerts.includes(id) ? "\uCD9C\uAC04 \uC54C\uB9BC \uD574\uC81C" : "\uCD9C\uAC04 \uC54C\uB9BC", "bell"], ["editions", "\uD310\uBCF8\xB7\uC2DC\uB9AC\uC988", "list"], ...features.publicReviews ? [["bookCommunity", "\uB3C5\uC790 \uB9AC\uBDF0", "users"]] : [], ["manual", "\uB3C4\uC11C \uC815\uBCF4 \uD3B8\uC9D1", "pen"]].map(([a, t, i]) => btn(a, t, id, "menuitem", i)).join(""), "</div>").concat(b.source ? btn("openSource", "\uB3C4\uC11C \uC815\uBCF4 \uCD9C\uCC98 \uC5F4\uAE30", id, "linkbtn") : "")) + panel("\uB0B4 \uB9AC\uBDF0", reviews.map((r) => reviewCard(r)).join("") || empty("\uC774 \uCC45\uC5D0\uC11C \uC5B4\uB5A4 \uC810\uC774 \uAE30\uC5B5\uC5D0 \uB0A8\uC558\uB098\uC694?")) + (notes.length ? panel("\uC800\uC7A5\uD55C \uBB38\uC7A5", notes.map(noteCard).join("")) : "");
  };
  A.alertBook = async (id) => {
    ownBook(book(id));
    let arr = db.profile.alerts;
    db.profile.alerts = arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];
    db.profile.updated = now();
    save();
    if (db.profile.alerts.includes(id)) await native("notifyPermission");
    await applyNotices();
    render();
    showToast(db.profile.alerts.includes(id) ? "\uCD9C\uAC04 \uC54C\uB9BC\uC744 \uB2F4\uC558\uC5B4\uC694." : "\uCD9C\uAC04 \uC54C\uB9BC\uC744 \uD574\uC81C\uD588\uC5B4\uC694.");
  };
  A.editions = async (id) => {
    const b = book(id);
    const variants = listBooks().filter((x) => x.id !== id && x.title === b.title);
    const series = b.series ? listBooks().filter((x) => x.series === b.series).sort((a, b2) => num(a.volume) - num(b2.volume)) : [];
    let head = panel("\uAC19\uC740 \uC81C\uBAA9\uC758 \uD310\uBCF8", [b, ...variants].map((x) => rowBook(x, "book", [x.publisher, x.author, x.release, x.isbn].filter(Boolean).join(" \xB7 "))).join(""));
    sheet("\uD310\uBCF8\xB7\uC2DC\uB9AC\uC988", head + panel("\uC2DC\uB9AC\uC988 \uC21C\uC11C", series.map((x) => rowBook(x, "book", (x.volume || "?") + "\uAD8C")).join("") || empty("\uB3C4\uC11C \uC815\uBCF4\uC5D0 \uC2DC\uB9AC\uC988 \uC774\uB984\uACFC \uAD8C\uC218\uB97C \uB4F1\uB85D\uD560 \uC218 \uC788\uC5B4\uC694.")) + btn("findEditions", "\uB2E4\uB978 \uD310\uBCF8 \uAC80\uC0C9", id, "btn wide", "search"));
  };
  A.findEditions = async (id) => {
    tab("discover");
    await F.search({ q: book(id).title });
  };
  var shelfFilter = "all";
  var notesQuery = "";
  var noteGroup = "";
  var reviewTab = "mine";
  var pendingNoteBook = "";
  var noteEditId = "";
  var logMonth = day();
  var logDay = day();
  function listOwnReviews() {
    return all(db.reviews).sort((a, b) => b.updated.localeCompare(a.updated));
  }
  function reviewTabs() {
    const tabs = [["mine", "\uB0B4 \uB9AC\uBDF0"]];
    if (auth.token || features.accountConnection) tabs.push(["friends", "\uCE5C\uAD6C \uD53C\uB4DC"]);
    if (features.publicReviews) tabs.push(["public", "\uACF5\uAC1C \uB9AC\uBDF0"]);
    return tabs;
  }
  V.reviews = () => {
    const tabs = reviewTabs();
    if (!tabs.some(([key]) => key === reviewTab)) reviewTab = "mine";
    const selector = tabs.length > 1 ? '<div class="chips">'.concat(tabs.map(
      ([key, label]) => btn("reviewTab", label, key, "chip " + (reviewTab === key ? "on" : ""))
    ).join(""), "</div>") : "";
    const reviews = reviewTab === "mine" ? listOwnReviews().map((r) => reviewCard(r)).join("") || empty("\uCCAB \uB9AC\uBDF0\uB97C \uB0A8\uACA8\uBCF4\uC138\uC694.") : feedHTML();
    return panel(tabs.length === 1 ? "\uB0B4 \uB9AC\uBDF0" : "\uB9AC\uBDF0", selector + btn("chooseReview", "\uB9AC\uBDF0 \uC4F0\uAE30", "", "btn primary", "pen") + reviews);
  };
  A.reviewTab = (id) => {
    if (!reviewTabs().some(([key]) => key === id)) return;
    reviewTab = id;
    if (id !== "mine") social.feed = [];
    render();
    if (id !== "mine") loadFeed();
  };
  A.editReview = (id) => {
    const r = db.reviews[id];
    if (r) go("write", { id: r.bookId, reviewId: id });
  };
  var scopes = { private: "\uB098\uB9CC \uBCF4\uAE30", friends: "\uCE5C\uAD6C \uACF5\uAC1C", public: "\uC804\uCCB4 \uACF5\uAC1C" };
  function reviewScopes() {
    return Object.entries(scopes).filter(
      ([scope]) => scope === "private" || scope === "friends" && !!auth.token || scope === "public" && features.publicReviews
    );
  }
  function draftKey(s) {
    return s.reviewId || "new:" + s.id;
  }
  V.write = (s) => {
    const b = book(s.id);
    if (!b) return empty("\uCC45\uC744 \uBA3C\uC800 \uACE8\uB77C\uC8FC\uC138\uC694.");
    const r = Object.assign({ stars: 5, style: 3, immersion: 3, scope: "private" }, s.reviewId ? db.reviews[s.reviewId] : {}, db.drafts[draftKey(s)] || {});
    const notes = all(db.notes).filter((n) => n.bookId === s.id);
    const options = reviewScopes();
    return panel(b.title, '<form data-f="review" data-id="'.concat(esc(s.id), '">').concat(field("\uD55C \uC904 \uB9AC\uBDF0", "line", r.line, "text", 'required maxlength="180" placeholder="\uC774 \uCC45\uC744 \uD55C \uBB38\uC7A5\uC73C\uB85C \uB9D0\uD55C\uB2E4\uBA74?"'), '<div class="actions">').concat(btn("voice", "\uB9D0\uB85C \uC785\uB825", "", "btn small", "mic")).concat(btn("prompt", "\uC9C8\uBB38\uC73C\uB85C \uC2DC\uC791", "", "btn small", "pen")).concat(notes.length ? btn("takeNote", "\uB0B4 \uBB38\uC7A5 \uBD88\uB7EC\uC624\uAE30", s.id, "btn small", "quote") : "", "</div>").concat(sel("\uBCC4\uC810", "stars", [1, 2, 3, 4, 5].map((x) => [x, "\u2605".repeat(x) + " " + x + "\uC810"]), r.stars), '<div class="grid2">').concat(sel("\uBB38\uCCB4", "style", [1, 2, 3, 4, 5], r.style)).concat(sel("\uBAB0\uC785\uB3C4", "immersion", [1, 2, 3, 4, 5], r.immersion), "</div>").concat(area("\uC790\uC138\uD55C \uAC10\uC0C1", "body", r.body)).concat(check("spoiler", "\uC790\uC138\uD55C \uAC10\uC0C1\uC5D0 \uC2A4\uD3EC\uC77C\uB7EC \uD45C\uC2DC", !!r.spoiler)).concat(field("\uC774\uB7F0 \uBD84\uAED8 \uCD94\uCC9C\uD574\uC694", "recommend", r.recommend)).concat(area("\uC77D\uAE30 \uC804 \uAE30\uB300\uD3C9", "before", r.before || (db.shelves[s.id] || {}).before)).concat(options.length > 1 ? sel("\uACF5\uC720 \uBC94\uC704", "scope", options, r.scope) : "", '<p class="hint">').concat(auth.token ? "\uC120\uD0DD\uD55C \uBC94\uC704\uB85C \uC800\uC7A5\uD574\uC694." : "\uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uD574\uC694.", '</p><button class="btn primary wide" type="submit">\uB9AC\uBDF0 \uC800\uC7A5</button></form>'));
  };
  inputHandlers.review = (f) => {
    const d = dataForm(f);
    d.spoiler = f.elements.spoiler.checked;
    db.drafts[draftKey(state())] = d;
    save(false);
  };
  A.prompt = () => {
    const f = $("form[data-f=review]");
    const questions = ["\uAC00\uC7A5 \uC624\uB798 \uAE30\uC5B5\uD558\uACE0 \uC2F6\uC740 \uC7A5\uBA74\uC740?", "\uC77D\uAE30 \uC804\uACFC \uB2EC\uB77C\uC9C4 \uC0DD\uAC01\uC740?", "\uC774 \uCC45\uC774 \uB5A0\uC62C\uB9AC\uAC8C \uD55C \uC0AC\uB78C\uC740?"];
    sheet("\uC5B4\uB5A4 \uC9C8\uBB38\uC73C\uB85C \uC2DC\uC791\uD560\uAE4C\uC694?", questions.map((x) => menu("promptPick", x, "pen", x)).join(""));
  };
  A.promptPick = (q) => {
    closeSheet();
    const f = $("form[data-f=review]");
    f.elements.body.value += (f.elements.body.value ? "\n\n" : "") + q + "\n";
    f.elements.body.focus();
    inputHandlers.review(f);
  };
  A.takeNote = (id) => sheet("\uC800\uC7A5\uD55C \uBB38\uC7A5", all(db.notes).filter((n) => n.bookId === id).map((n) => menu("takeOne", n.text, "quote", n.id)).join(""));
  A.takeOne = (id) => {
    closeSheet();
    const f = $("form[data-f=review]"), n = db.notes[id];
    f.elements.body.value += (f.elements.body.value ? "\n\n" : "") + "\u201C" + n.text + "\u201D" + (n.page ? " (" + n.page + "\uCABD)" : "");
    inputHandlers.review(f);
  };
  A.voice = async () => {
    const s = await native("voice");
    const f = $("form[data-f=review]");
    f.elements.line.value = (f.elements.line.value + " " + s).trim().slice(0, 180);
    inputHandlers.review(f);
  };
  F.review = (d, id, f) => {
    if (!d.line.trim()) throw Error("\uD55C \uC904 \uB9AC\uBDF0\uB97C \uC785\uB825\uD574 \uC8FC\uC138\uC694.");
    const b = book(id);
    ownBook(b);
    const prev = state().reviewId, newId = prev || unique();
    touch("reviews", newId, { ...d, scope: reviewScopes().some(([key]) => key === d.scope) ? d.scope : "private", line: d.line.trim(), stars: num(d.stars, 1, 5), style: num(d.style, 1, 5), immersion: num(d.immersion, 1, 5), spoiler: f.elements.spoiler.checked, bookId: id, date: prev ? db.reviews[prev].date : now(), deleted: false });
    delete db.drafts[draftKey(state())];
    save();
    reviewTab = "mine";
    tab("reviews");
    showToast("\uB9AC\uBDF0\uB97C \uC800\uC7A5\uD588\uC5B4\uC694.");
  };
  function shelfRow(entry) {
    const b = book(entry.id);
    if (!b) return "";
    const subtitle = statusNames[entry.status] + (entry.status === "reading" ? " \xB7 " + progressText(b, entry) : "");
    return '<div class="shelf-entry">'.concat(rowBook(b, "book", subtitle, "")).concat(ib("status", b.title + " \uC11C\uC7AC \uAD00\uB9AC", "more", entry.id), "</div>");
  }
  V.shelf = () => {
    let ss = all(db.shelves).filter((s) => shelfFilter === "all" || s.status === shelfFilter).sort((a, b) => num(a.priority || 999) - num(b.priority || 999) || b.updated.localeCompare(a.updated));
    return panel(db.profile.name ? db.profile.name + "\uC758 \uC11C\uC7AC" : "\uB0B4 \uCC45\uC7A5", '<div class="chips">'.concat([["all", "\uC804\uCCB4"], ...Object.entries(statusNames)].map(([k, v]) => btn("shelfFilter", v, k, "chip " + (k === shelfFilter ? "on" : ""))).join(""), "</div>").concat(ss.map(shelfRow).join("") || empty("\uCC45 \uC0C1\uC138\uC5D0\uC11C \u2018\uB0B4 \uC11C\uC7AC\uC5D0 \uB2F4\uAE30\u2019\uB97C \uB20C\uB7EC\uBCF4\uC138\uC694."), '<div class="actions">').concat(btn("pickReading", "\uCC45 \uB2F4\uAE30", "", "btn butter", "plus")).concat(btn("priority", "\uC77D\uC744 \uC21C\uC11C", "", "btn small", "list"), "</div>")) + panel("\uB3C5\uC11C \uC0DD\uD65C", '<div class="grid2">'.concat([["record", "\uB3C5\uC11C \uAE30\uB85D", "clock"], ["notes", "\uBB38\uC7A5 \uCC45\uAC08\uD53C", "quote"], ["collection", "\uD14C\uB9C8 \uCC45\uC7A5", "marked"], ["loans", "\uB300\uC5EC \uAE30\uB85D", "list"], ["stats", "\uB3C5\uC11C \uACB0\uC0B0", "stats"], ["habits", "\uBAA9\uD45C\xB7\uC54C\uB9BC", "bell"], ["social", auth.token || features.accountConnection ? "\uCE5C\uAD6C\xB7\uBAA8\uC784" : "\uCE5C\uAD6C\uC5D0\uAC8C \uCD94\uCC9C", "users"], ["settings", "\uC124\uC815\xB7\uB0B4\uBCF4\uB0B4\uAE30", "settings"]].map(([a, t, i]) => btn(a, t, "", "menuitem", i)).join(""), "</div>"));
  };
  A.shelfFilter = (id) => {
    shelfFilter = id;
    render();
  };
  A.priority = () => {
    const rows = all(db.shelves).filter((x) => x.status === "wish").sort((a, b) => num(a.priority || 999) - num(b.priority || 999));
    sheet("\uC77D\uC744 \uCC45 \uC21C\uC11C", rows.length ? rows.map((x, i) => '<div class="rowtitle"><span>'.concat(i + 1, ". ").concat(esc(book(x.id).title), "</span>").concat(btn("priorityUp", "\uC55E\uC73C\uB85C", x.id, "btn small"), "</div>")).join("") : empty("\u2018\uC77D\uACE0 \uC2F6\uC5B4\uC694\u2019\uC5D0 \uB2F4\uC740 \uCC45\uC758 \uC21C\uC11C\uB97C \uC815\uD560 \uC218 \uC788\uC5B4\uC694."));
  };
  A.priorityUp = (id) => {
    const rows = all(db.shelves).filter((x) => x.status === "wish").sort((a, b) => num(a.priority || 999) - num(b.priority || 999));
    const i = rows.findIndex((x) => x.id === id);
    if (i > 0) [rows[i - 1], rows[i]] = [rows[i], rows[i - 1]];
    rows.forEach((x, j) => touch("shelves", x.id, { priority: j + 1 }));
    save();
    A.priority();
  };
  A.progress = (id) => {
    const s = db.shelves[id] || {}, b = book(id);
    sheet("\uC9C4\uB3C4 \uAE30\uB85D", form("progress", field("\uD604\uC7AC \uD398\uC774\uC9C0", "page", s.page || 0, "number", 'required min="0"') + field("\uC804\uCCB4 \uD398\uC774\uC9C0", "total", s.total || b.pages || "", "number", 'min="1"') + area("\uC77D\uAE30 \uC804 \uAE30\uB300\uD3C9", "before", s.before), "\uAE30\uB85D\uD558\uAE30", id));
  };
  F.progress = (d, id) => {
    const b = book(id), s = db.shelves[id] || {}, page = num(d.page), total = num(d.total);
    if (total && page > total) throw Error("\uD604\uC7AC \uD398\uC774\uC9C0\uAC00 \uC804\uCCB4 \uD398\uC774\uC9C0\uBCF4\uB2E4 \uCEE4\uC694.");
    ownBook(b);
    let cycles2 = (s.cycles || []).slice(), done = total > 0 && page === total;
    if (done && s.status !== "done") cycles2.push({ date: day(), pages: total });
    const delta = Math.max(0, page - (s.status === "done" && !done ? 0 : s.page || 0));
    touch("shelves", id, { page, total, before: d.before, status: done ? "done" : "reading", cycles: cycles2, deleted: false });
    touch("logs", unique(), { bookId: id, date: day(), page, delta, seconds: 0 });
    save();
    widget();
    closeSheet();
    render();
    showToast("\uC9C4\uB3C4\uB97C \uAE30\uB85D\uD588\uC5B4\uC694.");
  };
  function noteCard(n) {
    return '<article class="linecard"><small>'.concat(esc((book(n.bookId) || {}).title || "")).concat(n.page ? " \xB7 " + esc(n.page) + "\uCABD" : "", " \xB7 ").concat(esc(n.group || "\uB0B4 \uBB38\uC7A5"), '</small><blockquote class="content">\u201C').concat(esc(n.text), "\u201D</blockquote>").concat(n.memo ? '<p class="hint">' + esc(n.memo) + "</p>" : "").concat(btn("editNote", "\uC218\uC815", n.id, "btn small"), " ").concat(btn("dropNote", "\uC0AD\uC81C", n.id, "linkbtn"), "</article>");
  }
  V.notes = () => {
    const ns = all(db.notes).sort((a, b) => b.updated.localeCompare(a.updated));
    const filtered = ns.filter((n) => (!noteGroup || n.group === noteGroup) && [n.text, n.memo, (book(n.bookId) || {}).title].join(" ").toLowerCase().includes(notesQuery.toLowerCase()));
    return panel("\uB098\uC758 \uBB38\uC7A5\uC9D1", '<form class="searchbar" data-f="noteSearch"><input name="q" aria-label="\uBB38\uC7A5\xB7\uBA54\uBAA8 \uAC80\uC0C9" placeholder="\uBB38\uC7A5\uC774\uB098 \uBA54\uBAA8 \uAC80\uC0C9" value="'.concat(esc(notesQuery), '"><button class="btn small" type="submit">\uAC80\uC0C9</button></form><div class="chips">').concat(["", ...uniq(ns.map((n) => n.group).filter(Boolean))].map((g) => btn("noteGroup", g || "\uC804\uCCB4", g, "chip " + (g === noteGroup ? "on" : ""))).join(""), '</div><div class="actions">').concat(btn("chooseNote", "\uBB38\uC7A5 \uC800\uC7A5", "", "btn butter", "plus")).concat(btn("randomNote", "\uC608\uC804 \uBB38\uC7A5 \uB2E4\uC2DC \uBCF4\uAE30", "", "btn small", "quote"), "</div>").concat(filtered.map(noteCard).join("") || empty("\uCC45 \uC18D\uC5D0\uC11C \uB9C8\uC74C\uC5D0 \uB4E0 \uBB38\uC7A5\uC744 \uBAA8\uC544\uBCF4\uC138\uC694.")));
  };
  F.noteSearch = (d) => {
    notesQuery = d.q.trim();
    render();
  };
  A.noteGroup = (id) => {
    noteGroup = id;
    render();
  };
  A.chooseNote = () => pick("\uBB38\uC7A5\uC744 \uB2F4\uC744 \uCC45", "note");
  A.note = (id) => {
    noteEditId = "";
    noteEditor(id);
  };
  A.editNote = (id) => {
    noteEditId = id;
    noteEditor(db.notes[id].bookId);
  };
  function noteEditor(id, ocr = "") {
    pendingNoteBook = id;
    const n = db.notes[noteEditId] || {};
    sheet("\uBB38\uC7A5 \uCC45\uAC08\uD53C", form("note", area("\uCC45 \uC18D \uBB38\uC7A5", "text", ocr || n.text, true) + btn("ocr", "\uBB38\uC7A5 \uCD2C\uC601\xB7\uAC00\uC838\uC624\uAE30", "", "btn small", "camera") + field("\uCABD\uC218 \uB610\uB294 \uC804\uC790\uCC45 \uC704\uCE58", "page", n.page) + field("\uBB38\uC7A5\uC9D1 \uC774\uB984", "group", n.group || "\uB0B4 \uBB38\uC7A5") + area("\uB0B4 \uC0DD\uAC01", "memo", n.memo), "\uBB38\uC7A5 \uC800\uC7A5", id));
  }
  A.ocr = () => photoChoice("text");
  F.note = (d, id) => {
    if (!d.text.trim()) throw Error("\uBB38\uC7A5\uC744 \uC785\uB825\uD574 \uC8FC\uC138\uC694.");
    ownBook(book(id));
    touch("notes", noteEditId || unique(), { ...d, bookId: id, deleted: false });
    save();
    noteEditId = "";
    closeSheet();
    go("notes");
    showToast("\uBB38\uC7A5\uC744 \uB2F4\uC558\uC5B4\uC694.");
  };
  A.dropNote = (id) => sheet("\uC774 \uBB38\uC7A5\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694?", btn("dropNoteYes", "\uC0AD\uC81C", id, "btn danger") + " " + btn("close", "\uCDE8\uC18C"));
  A.dropNoteYes = (id) => {
    remove("notes", id);
    closeSheet();
    render();
  };
  A.randomNote = () => {
    const ns = all(db.notes);
    if (ns.length) sheet("\uB2E4\uC2DC \uB9CC\uB09C \uBB38\uC7A5", noteCard(ns[Math.floor(Math.random() * ns.length)]));
    else showToast("\uC800\uC7A5\uD55C \uBB38\uC7A5\uC774 \uC544\uC9C1 \uC5C6\uC5B4\uC694.");
  };
  V.record = () => {
    const logs = all(db.logs).filter((x) => x.date === logDay), dates = new Set(all(db.logs).map((x) => x.date));
    return panel("\uB3C5\uC11C \uD0C0\uC774\uBA38", db.timer ? '<p class="content">'.concat(esc((book(db.timer.id) || {}).title), " \xB7 ").concat(Math.max(0, Math.floor((Date.now() - db.timer.at) / 6e4)), "\uBD84 \uACBD\uACFC</p>").concat(btn("stopTimer", "\uD0C0\uC774\uBA38 \uC885\uB8CC", "", "btn primary", "clock")) : btn("pickTimer", "\uC77D\uC744 \uCC45 \uACE0\uB974\uACE0 \uC2DC\uC791", "", "btn primary", "clock")) + panel("\uB3C5\uC11C \uB2EC\uB825", calendarHTML(logMonth, dates, logDay, "logPick", "logMove")) + panel(logDay + " \uAE30\uB85D", logs.map((x) => rowBook(book(x.bookId), "book", x.seconds ? Math.max(1, Math.round(x.seconds / 60)) + "\uBD84 \uB3C5\uC11C" : x.page + "\uCABD\uAE4C\uC9C0 \xB7 " + x.delta + "\uCABD \uC77D\uC74C")).join("") || empty("\uC774\uB0A0 \uC800\uC7A5\uD55C \uAE30\uB85D\uC774 \uC5C6\uC5B4\uC694."));
  };
  A.logMove = (i) => {
    logMonth = shiftMonth(logMonth, i);
    logDay = logMonth;
    render();
  };
  A.logPick = (i) => {
    logDay = i;
    render();
  };
  A.pickTimer = () => pick("\uC77D\uC744 \uCC45", "startTimer");
  A.startTimer = (id) => {
    ownBook(book(id));
    db.timer = { id, at: Date.now() };
    save(false);
    closeSheet();
    tab("record");
    showToast("\uD0C0\uC774\uBA38\uB97C \uC2DC\uC791\uD588\uC5B4\uC694.");
  };
  A.stopTimer = () => {
    const t = db.timer;
    if (!t) return;
    touch("logs", unique(), { bookId: t.id, date: day(), seconds: Math.max(1, Math.round((Date.now() - t.at) / 1e3)), delta: 0 });
    db.timer = null;
    save();
    render();
    showToast("\uB3C5\uC11C \uC2DC\uAC04\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.");
  };
  V.collection = () => panel("\uD14C\uB9C8 \uCC45\uC7A5", btn("newCollection", "\uC0C8 \uCC45\uC7A5", "", "btn butter", "plus") + all(db.collections).map((c) => '<article class="linecard"><h3>'.concat(esc(c.title), "</h3>").concat((c.ids || []).map((id) => rowBook(book(id))).join(""), '<div class="actions">').concat(btn("collectionEdit", "\uCC45 \uACE0\uB974\uAE30", c.id, "btn small")).concat(btn("shareCollection", auth.token ? "\uBAA9\uB85D\xB7QR \uACF5\uC720" : "\uBAA9\uB85D \uACF5\uC720", c.id, "btn small", "share"), "</div></article>")).join(""));
  A.newCollection = () => sheet("\uD14C\uB9C8 \uCC45\uC7A5 \uB9CC\uB4E4\uAE30", form("newCollection", field("\uCC45\uC7A5 \uC774\uB984", "title", "", "text", 'required maxlength="80"'), "\uB9CC\uB4E4\uAE30"));
  F.newCollection = (d) => {
    const id = unique();
    touch("collections", id, { title: d.title, ids: [] });
    save();
    closeSheet();
    render();
    A.collectionEdit(id);
  };
  A.collectionEdit = (id) => {
    const c = db.collections[id];
    const set = uniq([...c.ids || [], ...all(db.shelves).map((s) => s.id), ...listBooks().map((b) => b.id)]).map(book).filter(Boolean);
    sheet(c.title, form("collectionEdit", set.map((b) => "<div>" + check("ids", b.title, c.ids.includes(b.id), b.id) + "</div>").join(""), "\uC120\uD0DD \uC800\uC7A5", id));
  };
  F.collectionEdit = (d, id, f) => {
    const ids = new FormData(f).getAll("ids");
    ids.forEach((x) => ownBook(book(x)));
    touch("collections", id, { ids });
    save();
    closeSheet();
    render();
  };
  V.loans = () => panel("\uBE4C\uB9AC\uACE0 \uBE4C\uB824\uC900 \uCC45", btn("pickLoan", "\uB300\uC5EC \uAE30\uB85D \uCD94\uAC00", "", "btn butter", "plus") + all(db.loans).sort((a, b) => a.due.localeCompare(b.due)).map((x) => '<div class="linecard"><b>'.concat(esc((book(x.bookId) || {}).title), "</b><p>").concat(esc(x.person), " \xB7 ").concat(esc(x.kind), " \xB7 ").concat(esc(x.due), "</p>").concat(x.returned ? "<small>\uBC18\uB0A9 \uC644\uB8CC</small>" : btn("returnLoan", "\uBC18\uB0A9 \uC644\uB8CC", x.id, "btn small"), "</div>")).join(""));
  A.pickLoan = () => pick("\uB300\uC5EC\uD560 \uCC45", "loan");
  A.loan = (id) => sheet("\uB300\uC5EC \uAE30\uB85D", form("loan", sel("\uAD6C\uBD84", "kind", ["\uBE4C\uB824\uC90C", "\uBE4C\uB9BC"], "\uBE4C\uB824\uC90C") + field("\uC0C1\uB300\uBC29", "person", "", "text", "required") + field("\uBC18\uB0A9 \uC608\uC815\uC77C", "due", day(), "date", "required"), "\uC800\uC7A5", id));
  F.loan = (d, id) => {
    ownBook(book(id));
    touch("loans", unique(), { ...d, bookId: id, returned: false });
    save();
    closeSheet();
    go("loans");
  };
  A.returnLoan = (id) => {
    touch("loans", id, { returned: true });
    save();
    render();
  };
  V.subscriptions = () => {
    const p = db.profile;
    return panel("\uAD6C\uB3C5\uD560 \uC2E0\uAC04", form("subscriptions", field("\uC88B\uC544\uD558\uB294 \uC791\uAC00", "authors", p.authors.join(", "), "text", 'placeholder="\uC608: \uD55C\uAC15, \uAE40\uCD08\uC5FD"') + field("\uAE30\uB2E4\uB9AC\uB294 \uC2DC\uB9AC\uC988", "series", p.series.join(", "), "text", 'placeholder="\uC2DC\uB9AC\uC988 \uC774\uB984, \uC27C\uD45C\uB85C \uAD6C\uBD84"') + '<p class="hint">\uC0C8\uB85C \uB4F1\uB85D\uB41C \uCC45\uC5D0\uC11C \uC791\uAC00\uC640 \uC2DC\uB9AC\uC988\uB97C \uCC3E\uC544 \uC54C\uB824\uB4DC\uB824\uC694.</p><h3 class="section">\uC8FC\uAC04 \uC7A5\uB974 \uC18C\uC2DD</h3><div class="checkset">' + uniq(newest().map((b) => b.genre)).sort().map((g) => check("genres", g, p.genres.includes(g), g)).join("") + "</div>", "\uAD6C\uB3C5 \uC800\uC7A5")) + panel("\uCD9C\uAC04 \uC54C\uB9BC\uC744 \uB2F4\uC740 \uCC45", p.alerts.map((x) => rowBook(book(x))).join("") || empty("\uCC45 \uC0C1\uC138\uC758 \uC885 \uBAA8\uC591\uC744 \uB20C\uB7EC \uAE30\uB2E4\uB9AC\uB294 \uCC45\uC744 \uB2F4\uC544\uBCF4\uC138\uC694."));
  };
  F.subscriptions = async (d, id, f) => {
    Object.assign(db.profile, { authors: split(d.authors), series: split(d.series), genres: new FormData(f).getAll("genres"), updated: now() });
    save();
    await native("notifyPermission");
    await applyNotices();
    render();
    showToast("\uAD6C\uB3C5\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.");
  };
  V.habits = () => {
    const p = db.profile;
    const today = all(db.logs).filter((l) => l.date === day()).reduce((s, l) => s + (l.delta || 0), 0);
    return panel("\uB3C5\uC11C \uBAA9\uD45C", form("habits", field("\uC62C\uD574 \uC77D\uC744 \uCC45 (\uAD8C)", "goal", p.goal, "number", 'min="1" max="5000" required') + field("\uD558\uB8E8 \uC77D\uC744 \uBD84\uB7C9 (\uCABD)", "challenge", p.challenge, "number", 'min="1" max="9999" required') + '<p class="hint">\uC624\uB298 '.concat(today, " / ").concat(p.challenge, "\uCABD</p>") + check("remind", "\uC815\uD55C \uC2DC\uAC04\uC5D0 \uB3C5\uC11C \uC54C\uB9BC", p.remind) + field("\uC54C\uB9BC \uC2DC\uAC01", "time", p.time, "time", "required") + '<div class="checkset">' + "\uC77C\uC6D4\uD654\uC218\uBAA9\uAE08\uD1A0".split("").map((d, i) => check("days", d, p.days.includes(i), i)).join("") + "</div>", "\uBAA9\uD45C \uC800\uC7A5"));
  };
  F.habits = async (d, id, f) => {
    Object.assign(db.profile, { goal: num(d.goal, 1, 5e3), challenge: num(d.challenge, 1, 9999), remind: f.elements.remind.checked, time: d.time, days: new FormData(f).getAll("days").map(Number), updated: now() });
    if (db.profile.remind && !db.profile.days.length) throw Error("\uC54C\uB9BC \uBC1B\uC744 \uC694\uC77C\uC744 \uACE8\uB77C\uC8FC\uC138\uC694.");
    save();
    if (db.profile.remind) await native("notifyPermission");
    await applyNotices();
    render();
    showToast("\uB3C5\uC11C \uBAA9\uD45C\uB97C \uC800\uC7A5\uD588\uC5B4\uC694.");
  };
  function cycles() {
    const completed = [];
    for (const entry of Object.values(db.shelves)) {
      if (entry) for (const cycle of entry.cycles || []) completed.push({ ...cycle, id: entry.id });
    }
    return completed;
  }
  var statsYear = (/* @__PURE__ */ new Date()).getFullYear();
  function bookStats() {
    const yr = String(statsYear), cs = cycles().filter((c) => c.date.startsWith(yr)), logs = all(db.logs).filter((x) => x.date.startsWith(yr)), genres = {}, months = {};
    for (let m = 1; m <= 12; m++) months[("0" + m).slice(-2)] = { count: 0, pages: 0 };
    for (const c of cs) {
      months[c.date.slice(5, 7)].count++;
      const g = (book(c.id) || {}).genre || "\uBBF8\uBD84\uB958";
      genres[g] = (genres[g] || 0) + 1;
    }
    for (const l of logs) months[l.date.slice(5, 7)].pages += l.delta || 0;
    return { cs, logs, genres, months };
  }
  V.stats = () => {
    const { cs, logs, months, genres } = bookStats();
    const authors = {};
    for (const c of cs) {
      const a = (book(c.id) || {}).author || "\uC800\uC790 \uBBF8\uB4F1\uB85D";
      authors[a] = (authors[a] || 0) + 1;
    }
    const top = db.profile["top" + statsYear] || [];
    return panel("\uB098\uC758 \uB3C5\uC11C \uACB0\uC0B0", '<div class="rowtitle">'.concat(ib("statsMove", "\uC791\uB144", "back", "-1"), "<b>").concat(statsYear, "\uB144</b>").concat(ib("statsMove", "\uB0B4\uB144", "next", "1"), '</div><div class="stats"><div class="stat"><b>').concat(cs.length, "\uAD8C</b><small>\uC644\uB3C5 / \uBAA9\uD45C ").concat(num(db.profile.goal), '\uAD8C</small></div><div class="stat"><b>').concat(logs.reduce((n, x) => n + (x.delta || 0), 0), '\uCABD</b><small>\uAE30\uB85D\uD55C \uD398\uC774\uC9C0</small></div><div class="stat"><b>').concat(uniq(logs.map((l) => l.date)).length, "\uC77C</b><small>\uAE30\uB85D\uD55C \uB0A0</small></div></div>")) + panel("\uC6D4\uBCC4 \uAE30\uB85D", Object.keys(months).sort().map((m) => '<div class="kv"><span>'.concat(Number(m), "\uC6D4</span><b>").concat(months[m].count, "\uAD8C \xB7 ").concat(months[m].pages, "\uCABD</b></div>")).join("")) + panel("\uC790\uC8FC \uC77D\uC740 \uC7A5\uB974\uC640 \uC791\uAC00", [genres, authors].map((map) => Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, n]) => '<div class="kv"><span>'.concat(esc(k), "</span><b>").concat(n, "\uAD8C</b></div>")).join("")).join("") || empty("\uC644\uB3C5 \uAE30\uB85D\uC774 \uC313\uC774\uBA74 \uC5EC\uAE30\uC5D0 \uBCF4\uC5EC\uC694.")) + panel("\uC62C\uD574\uC758 \uCC45 TOP 5", top.map((x) => rowBook(book(x))).join("") + btn("topBooks", "\uC62C\uD574\uC758 \uCC45 \uC120\uD0DD", "", "btn small", "star") + " " + btn("poster", "\uACB0\uC0B0 \uD3EC\uC2A4\uD130", "", "btn butter", "image"));
  };
  A.statsMove = (d) => {
    statsYear += Number(d);
    render();
  };
  A.topBooks = () => {
    const books2 = uniq([...bookStats().cs.map((x) => x.id), ...all(db.shelves).map((s) => s.id)]).map(book).filter(Boolean);
    const selected = db.profile["top" + statsYear] || [];
    sheet("\uC62C\uD574\uC758 \uCC45 TOP 5", books2.length ? form("topBooks", books2.map((b) => "<div>" + check("books", b.title, selected.includes(b.id), b.id) + "</div>").join(""), "\uC120\uD0DD \uC800\uC7A5") : empty("\uBA3C\uC800 \uB0B4 \uC11C\uC7AC\uC5D0 \uCC45\uC744 \uB2F4\uC544\uBCF4\uC138\uC694."));
  };
  F.topBooks = (d, id, f) => {
    const picks = new FormData(f).getAll("books");
    if (picks.length > 5) throw Error("\uCD5C\uB300 \uB2E4\uC12F \uAD8C\uAE4C\uC9C0 \uACE8\uB77C\uC8FC\uC138\uC694.");
    db.profile["top" + statsYear] = picks;
    db.profile.updated = now();
    save();
    closeSheet();
    render();
  };
  V.settings = () => panel("\uB0B4 \uC124\uC815", form("settings", field("\uC774\uB984 \uB610\uB294 \uBCC4\uBA85", "name", db.profile.name, "text", 'maxlength="40"') + sel("\uAE00\uC790 \uD06C\uAE30", "font", [[14, "\uC791\uAC8C"], [16, "\uAE30\uBCF8"], [18, "\uD06C\uAC8C"], [20, "\uC544\uC8FC \uD06C\uAC8C"]], db.profile.font) + sel("\uC904 \uAC04\uACA9", "leading", [[1.45, "\uC881\uAC8C"], [1.55, "\uAE30\uBCF8"], [1.85, "\uB113\uAC8C"], [2.1, "\uC544\uC8FC \uB113\uAC8C"]], db.profile.leading), "\uC124\uC815 \uC800\uC7A5")) + (auth.token || features.accountConnection ? panel(auth.token ? "\uB0B4 \uACC4\uC815" : "\uACC4\uC815\uACFC \uCE5C\uAD6C \uC5F0\uACB0", accountHTML()) : "") + panel("\uB3C5\uC11C \uAE30\uB85D \uB0B4\uBCF4\uB0B4\uAE30", btn("xlsx", "\uC5D1\uC140 \uD30C\uC77C", "", "btn", "download") + " " + btn("pdf", "PDF \uC800\uC7A5\xB7\uC778\uC1C4", "", "btn", "download")) + panel("\uC54C\uB9BC", menu("subscriptions", "\uC2E0\uAC04 \uAD6C\uB3C5", "bell") + menu("habits", "\uB3C5\uC11C \uBAA9\uD45C\xB7\uC54C\uB9BC", "clock"));
  F.settings = (d) => {
    Object.assign(db.profile, { name: d.name.trim(), font: Number(d.font), leading: Number(d.leading), updated: now() });
    save();
    render();
    showToast("\uC124\uC815\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.");
  };
  function exportTable() {
    const rows = [["\uC720\uD615", "\uCC45", "\uC800\uC790", "\uBD84\uB958", "\uAE30\uB85D\uC77C", "\uB0B4\uC6A9", "\uBCC4\uC810", "\uCABD\uC218", "ISBN"]];
    for (const s of all(db.shelves)) {
      const b = book(s.id);
      rows.push(["\uB0B4 \uC11C\uC7AC", b.title, b.author, statusNames[s.status], s.updated.slice(0, 10), s.before || "", "", s.page || 0, b.isbn || ""]);
    }
    for (const r of listOwnReviews()) {
      const b = book(r.bookId);
      rows.push(["\uB9AC\uBDF0", b.title, b.author, scopes[r.scope], r.date.slice(0, 10), [r.line, r.body, r.recommend].filter(Boolean).join("\n"), r.stars, "", b.isbn || ""]);
    }
    for (const q of all(db.notes)) {
      const b = book(q.bookId);
      rows.push(["\uCC45\uAC08\uD53C", b.title, b.author, q.group, q.updated.slice(0, 10), q.text + "\n" + q.memo, "", q.page || "", b.isbn || ""]);
    }
    for (const e of all(db.logs)) {
      const b = book(e.bookId);
      rows.push(["\uB3C5\uC11C \uAE30\uB85D", b.title, b.author, "", e.date, e.seconds ? Math.ceil(e.seconds / 60) + "\uBD84 \uB3C5\uC11C" : "\uC77D\uC740 \uCABD\uC218 " + e.delta, "", e.page || "", b.isbn || ""]);
    }
    return rows;
  }
  A.xlsx = async () => {
    const z = new JSZip();
    const t = "http://schemas.openxmlformats.org/";
    const rel = t + "officeDocument/2006/relationships/";
    z.file("[Content_Types].xml", '<Types xmlns="'.concat(t, 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'));
    const relations = (type, target) => '<Relationships xmlns="'.concat(t, 'package/2006/relationships"><Relationship Id="rId1" Type="').concat(rel).concat(type, '" Target="').concat(target, '"/></Relationships>');
    z.file("_rels/.rels", relations("officeDocument", "xl/workbook.xml"));
    z.file("xl/_rels/workbook.xml.rels", relations("worksheet", "worksheets/sheet1.xml"));
    z.file("xl/workbook.xml", '<workbook xmlns="'.concat(t, 'spreadsheetml/2006/main" xmlns:r="').concat(rel.slice(0, -1), '"><sheets><sheet name="\uB3C5\uC11C \uAE30\uB85D" sheetId="1" r:id="rId1"/></sheets></workbook>'));
    const lines = exportTable().map((row, i) => '<row r="' + (i + 1) + '">' + row.map((v, j) => '<c r="'.concat(String.fromCharCode(65 + j)).concat(i + 1, '" t="inlineStr"><is><t xml:space="preserve">').concat(esc(String(v).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "")), "</t></is></c>")).join("") + "</row>");
    z.file("xl/worksheets/sheet1.xml", '<worksheet xmlns="'.concat(t, 'spreadsheetml/2006/main"><sheetData>').concat(lines.join(""), "</sheetData></worksheet>"));
    await native("export", { data: await z.generateAsync({ type: "base64", compression: "DEFLATE" }), name: "\uC77D\uC744\uC9C0\uB3C4_" + day() + ".xlsx", mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    showToast("\uC5D1\uC140 \uD30C\uC77C\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.");
  };
  A.pdf = async () => {
    $("#printarea").innerHTML = "<h1>\uC77D\uC744\uC9C0\uB3C4 \xB7 \uB3C5\uC11C \uAE30\uB85D</h1><p>" + esc(db.profile.name || "\uB0B4 \uC11C\uC7AC") + " \xB7 " + day() + "</p>" + exportTable().slice(1).map((r) => "<article><h3>" + esc(r[1]) + "</h3><small>" + esc([r[0], r[3], r[4]].join(" \xB7 ")) + '</small><p class="content">' + esc(r[5]) + "</p></article>").join("");
    await native("print");
  };
  var sharing = {};
  var cardState = null;
  function shareTextBook(b) {
    return "\uAC19\uC774 \uC77D\uC744\uB798? \u300E" + b.title + "\u300F" + (b.author ? " \xB7 " + b.author : "") + (b.source ? "\n" + b.source : "");
  }
  A.shareBook = (id) => {
    const b = book(id);
    ownBook(b);
    save();
    sheet("\uCE5C\uAD6C\uC5D0\uAC8C \uCD94\uCC9C", form("sendBook", area("\uCD94\uCC9C \uD3B8\uC9C0", "text", shareTextBook(b), true), "\uCE74\uCE74\uC624\uD1A1\xB7SNS\uB85C \uBCF4\uB0B4\uAE30", id) + btn("bookCard", "\uC774\uBBF8\uC9C0 \uCE74\uB4DC \uB9CC\uB4E4\uAE30", id, "btn wide", "image"));
  };
  F.sendBook = async (d) => {
    await native("share", { text: d.text });
    closeSheet();
  };
  A.bookCard = (id) => {
    cardState = { book: book(id), line: "\uAC19\uC774 \uC77D\uC744\uB798?", skin: "butter", size: "square", cover: true, showLine: true, stars: 0 };
    cardEdit();
  };
  A.shareReview = (id) => {
    const r = db.reviews[id];
    if (!r || r.deleted) return;
    if (!features.publicReviews) {
      A.reviewCard(id);
      return;
    }
    if (r.scope === "private") {
      sheet("\uB098\uB9CC \uBCF4\uB294 \uB9AC\uBDF0", empty("\uACF5\uC720\uD558\uB824\uBA74 \uB9AC\uBDF0 \uC218\uC815\uC5D0\uC11C \uACF5\uAC1C \uBC94\uC704\uB97C \uBCC0\uACBD\uD574 \uC8FC\uC138\uC694.") + btn("editReview", "\uB9AC\uBDF0 \uC218\uC815", id, "btn primary"));
      return;
    }
    if (r.scope === "friends") {
      sheet("\uCE5C\uAD6C \uACF5\uAC1C \uB9AC\uBDF0", empty("\uCE5C\uAD6C\uB85C \uC5F0\uACB0\uB41C \uB3C5\uC790\uB9CC \uB85C\uADF8\uC778 \uD6C4 \uC77D\uC744 \uC218 \uC788\uC5B4\uC694.") + btn("reviewLink", "\uCE5C\uAD6C \uC804\uC6A9 \uB9C1\uD06C \uBCF4\uB0B4\uAE30", id, "btn", "share"));
      return;
    }
    sheet("\uB9AC\uBDF0 \uACF5\uC720", btn("reviewLink", "\uB9AC\uBDF0 \uB9C1\uD06C \uBCF4\uB0B4\uAE30", id, "btn", "share") + " " + btn("reviewCard", "\uC774\uBBF8\uC9C0 \uCE74\uB4DC \uB9CC\uB4E4\uAE30", id, "btn butter", "image"));
  };
  A.reviewLink = async (id) => {
    if (!features.publicReviews) return;
    if (!auth.token || !server) {
      if (!features.accountConnection) return;
      sheet("\uB9AC\uBDF0 \uB9C1\uD06C \uC5F0\uACB0", empty("\uC6F9\uC5D0\uC11C \uC5F4\uB9AC\uB294 \uB9AC\uBDF0 \uB9C1\uD06C\uB294 \uACC4\uC815 \uC5F0\uACB0 \uD6C4 \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC694.") + btn("settings", "\uACC4\uC815 \uC5F0\uACB0", "", "btn primary"));
      return;
    }
    await syncNow();
    await native("share", { text: (db.reviews[id].scope === "public" ? db.reviews[id].line + "\n" : "\uCE5C\uAD6C \uACF5\uAC1C \uB9AC\uBDF0\uAC00 \uB3C4\uCC29\uD588\uC5B4\uC694.\n") + server + "/r/" + id });
  };
  A.reviewCard = (id) => {
    const r = db.reviews[id];
    if (!r || r.deleted) return;
    if (features.publicReviews && r.scope !== "public") throw Error("\uC804\uCCB4 \uACF5\uAC1C \uB9AC\uBDF0\uB9CC \uCE74\uB4DC\uB85C \uBCF4\uB0BC \uC218 \uC788\uC5B4\uC694.");
    cardState = { book: book(r.bookId), line: r.line, stars: r.stars, skin: "butter", size: "square", cover: true, showLine: true };
    cardEdit();
  };
  function cardEdit() {
    const c = cardState;
    sheet("\uACF5\uC720 \uCE74\uB4DC \uD3B8\uC9D1", form("card", sel("\uBC30\uACBD", "skin", [["butter", "\uBC84\uD130 \uB178\uB791"], ["sky", "\uD558\uB298\uC0C9"], ["peach", "\uBCF5\uC22D\uC544"]], c.skin) + sel("\uC774\uBBF8\uC9C0 \uBE44\uC728", "size", [["square", "\uD53C\uB4DC\uC6A9 \uC815\uC0AC\uAC01"], ["story", "\uC2A4\uD1A0\uB9AC\uC6A9 \uC138\uB85C"]], c.size) + check("cover", "\uD45C\uC9C0 \uD45C\uC2DC", c.cover) + check("line", "\uBB38\uAD6C \uD45C\uC2DC", c.showLine) + check("stars", "\uBCC4\uC810 \uD45C\uC2DC", !!c.stars), "\uBBF8\uB9AC \uBCF4\uAE30"));
  }
  function loadImage(src) {
    return new Promise((ok, no) => {
      const im = new window.Image();
      im.crossOrigin = "anonymous";
      const t = setTimeout(() => no(Error("\uD45C\uC9C0 \uC77D\uAE30 \uC2DC\uAC04 \uCD08\uACFC")), 4500);
      im.onload = () => {
        clearTimeout(t);
        ok(im);
      };
      im.onerror = () => {
        clearTimeout(t);
        no(Error("\uD45C\uC9C0 \uC77D\uAE30 \uC2E4\uD328"));
      };
      im.src = src;
    });
  }
  function wrap(ctx, text, x, y, w, line, max) {
    let str = "", lines = [];
    for (const c of String(text)) {
      if (c === "\n" || ctx.measureText(str + c).width > w) {
        lines.push(str);
        str = c === "\n" ? "" : c;
      } else str += c;
    }
    if (str) lines.push(str);
    for (let i = 0; i < Math.min(lines.length, max); i++) ctx.fillText(lines[i] + (i === max - 1 && lines.length > max ? "\u2026" : ""), x, y + i * line);
    return y + Math.min(max, lines.length) * line;
  }
  function getCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }
  function drawCover(ctx, im, x, y, w, h) {
    const n = Math.min(w / im.naturalWidth, h / im.naturalHeight);
    const nw = im.naturalWidth * n, nh = im.naturalHeight * n;
    ctx.drawImage(im, x + (w - nw) / 2, y + (h - nh) / 2, nw, nh);
  }
  async function displayCard(c, label) {
    const image = c.toDataURL("image/png");
    sharing.last = image.split(",")[1];
    sheet(label, '<img class="poster" alt="\uACF5\uC720 \uC774\uBBF8\uC9C0 \uBBF8\uB9AC\uBCF4\uAE30" src="' + image + '"><div class="actions">' + btn("sendImage", "\uC774\uBBF8\uC9C0 \uACF5\uC720", "", "btn primary", "share") + btn("saveImage", "\uC774\uBBF8\uC9C0 \uC800\uC7A5", "", "btn", "download") + "</div>");
  }
  F.card = async (d, id, f) => {
    const c = cardState;
    c.skin = d.skin;
    c.size = d.size;
    c.cover = f.elements.cover.checked;
    c.showLine = f.elements.line.checked;
    const w = 720, h = c.size === "story" ? 1280 : 720, cv = getCanvas(w, h), ctx = cv.getContext("2d");
    ctx.fillStyle = { butter: "#fde7af", sky: "#c7e4ef", peach: "#f6c5af" }[c.skin];
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#172840";
    ctx.font = "bold 27px sans-serif";
    ctx.fillText("\uC77D\uC744\uC9C0\uB3C4", 45, 61);
    let y = 114;
    if (c.cover && (c.book.localCover || c.book.cover)) {
      try {
        const im = await loadCover(c.book);
        const height = h * 0.38;
        drawCover(ctx, im, 44, y, w - 88, height);
        y += height + 45;
      } catch (e) {
      }
    }
    ctx.fillStyle = "#172840";
    ctx.font = "bold 42px sans-serif";
    y = wrap(ctx, c.book.title, 45, y, w - 90, 48, 2) + 8;
    ctx.font = "25px sans-serif";
    y = wrap(ctx, c.book.author || "", 45, y, w - 90, 30, 1) + 16;
    if (f.elements.stars.checked && c.stars) {
      ctx.fillStyle = "#81552b";
      ctx.fillText("\u2605".repeat(c.stars), 45, y);
      y += 45;
    }
    ctx.fillStyle = "#22364b";
    ctx.font = "29px sans-serif";
    if (c.showLine) wrap(ctx, c.line, 45, y, w - 90, 38, Math.max(1, Math.floor((h - y - 24) / 38) + 1));
    await displayCard(cv, "\uACF5\uC720 \uCE74\uB4DC");
  };
  async function loadCover(b) {
    if (b.localCover) return loadImage(b.localCover);
    try {
      return await loadImage(b.cover);
    } catch (e) {
      if (!window.Readmap) throw e;
      const base64 = await native("coverImage", { url: b.cover });
      return loadImage("data:image/jpeg;base64," + base64);
    }
  }
  A.sendImage = () => native("share", { image: sharing.last, text: "\uC77D\uC744\uC9C0\uB3C4" });
  A.saveImage = () => native("export", { name: "\uC77D\uC744\uC9C0\uB3C4_" + day() + ".png", mime: "image/png", data: sharing.last });
  A.poster = async () => {
    const s = bookStats();
    const ids = uniq([...db.profile["top" + statsYear] || [], ...s.cs.map((x) => x.id)]).slice(0, 12), cv = getCanvas(800, 1050), ctx = cv.getContext("2d");
    ctx.fillStyle = "#f8e8be";
    ctx.fillRect(0, 0, 800, 1050);
    ctx.fillStyle = "#21344b";
    ctx.font = "bold 48px sans-serif";
    ctx.fillText(statsYear + " \uB098\uC758 \uCC45\uC7A5", 54, 95);
    ctx.font = "26px sans-serif";
    ctx.fillText("\uC77D\uC744\uC9C0\uB3C4 \xB7 " + s.cs.length + "\uAD8C \uC644\uB3C5", 54, 147);
    for (let i = 0; i < ids.length; i++) {
      const b = book(ids[i]), x = 55 + i % 4 * 177, y = 205 + Math.floor(i / 4) * 260;
      try {
        drawCover(ctx, await loadCover(b), x, y, 145, 170);
      } catch (e) {
      }
      ctx.fillStyle = "#22364b";
      ctx.font = "18px sans-serif";
      wrap(ctx, b.title, x, y + 198, 150, 22, 2);
    }
    if (!ids.length) {
      ctx.font = "30px sans-serif";
      ctx.fillText("\uC62C\uD574\uC758 \uB3C5\uC11C\uAC00 \uC2DC\uC791\uB418\uB294 \uACF3", 55, 310);
    }
    await displayCard(cv, "\uC5F0\uB9D0 \uB3C5\uC11C \uD3EC\uC2A4\uD130");
  };
  A.shareCollection = async (id) => {
    const c = db.collections[id], text = c.title + "\n" + c.ids.map((i) => "\u2022 " + (book(i) || {}).title).join("\n");
    sharing.text = text;
    let content = btn("collectionText", "\uBAA9\uB85D \uACF5\uC720", "", "btn primary", "share");
    if (auth.token && server) {
      await syncNow();
      const info = await api("collection", { id });
      const url = server + "/s/" + info.key;
      sharing.text = c.title + "\n" + url;
      const qr = await ReadQR.toDataURL(url, { margin: 2, width: 280 });
      content = '<img class="poster" alt="\uACF5\uAC1C \uCC45\uC7A5 QR" src="' + qr + '">' + content;
    } else if (features.accountConnection) content += empty("\uACC4\uC815\uC744 \uC5F0\uACB0\uD558\uBA74 \uC124\uCE58 \uC5C6\uC774 \uC5F4\uB9AC\uB294 \uACF5\uAC1C \uB9C1\uD06C\uC640 QR\uC744 \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC694.");
    sheet("\uD14C\uB9C8 \uCC45\uC7A5 \uACF5\uC720", content);
  };
  A.collectionText = () => native("share", { text: sharing.text });
  var social = { people: [], friends: [], incoming: [], letters: [], exchanges: [], clubs: [], feed: [], profiles: {}, club: null, detail: null, similar: [] };
  var feedToken = 0;
  var syncing = null;
  var syncAgain = false;
  function resetSocial() {
    social = { people: [], friends: [], incoming: [], letters: [], exchanges: [], clubs: [], feed: [], profiles: {}, club: null, detail: null, similar: [] };
  }
  function scheduleSync() {
    clearTimeout(syncClock);
    syncClock = setTimeout(() => syncNow().catch(() => {
    }), 700);
  }
  var synced = ["books", "shelves", "reviews", "notes", "logs", "collections", "loans"];
  async function syncNow() {
    if (!auth.token || !server) return;
    if (syncing) {
      syncAgain = true;
      return syncing;
    }
    const account = auth.id, token = auth.token, base = server;
    syncing = (async () => {
      const out = {};
      for (const k of synced) out[k] = Object.values(db[k]);
      out.profile = [{ ...db.profile, id: "profile", updated: db.profile.updated || "1970-01-01T00:00:00.000Z" }];
      const reply = await api("sync", { records: out });
      if (auth.token !== token || auth.id !== account || server !== base) return;
      let shelfChanged = false;
      for (const k of synced) for (const row of reply.records[k] || []) {
        const mine = db[k][row.id];
        if (!mine || row.updated > mine.updated) {
          db[k][row.id] = row;
          if (k === "shelves") shelfChanged = true;
        }
      }
      const prof = (reply.records.profile || [])[0];
      if (prof && prof.updated > (db.profile.updated || "")) db.profile = Object.assign(fresh().profile, prof);
      localStorage.setItem("readmap-local-owner", base + "|" + account);
      save(false);
      widget();
      applyNotices().catch(() => {
      });
      if (shelfChanged && ["shelf", "home", "book", "discover", "stats"].includes(nav[nav.length - 1].k) && !sheetOpen && !document.activeElement.matches("input,textarea,select")) render();
    })().finally(() => {
      syncing = null;
      if (syncAgain) {
        syncAgain = false;
        scheduleSync();
      }
    });
    return syncing;
  }
  window.addEventListener("online", () => {
    if (auth.token) scheduleSync();
  });
  function accountHTML() {
    if (auth.token) return '<p class="content">'.concat(esc(auth.name), " \xB7 ").concat(esc(auth.handle), '</p><div class="actions">').concat(btn("sync", "\uC9C0\uAE08 \uB3D9\uAE30\uD654", "", "btn", "refresh")).concat(btn("logout", "\uB85C\uADF8\uC544\uC6C3", "", "btn small"), "</div>");
    if (!features.accountConnection) return "";
    return '<p class="hint">\uCE5C\uAD6C \uD53C\uB4DC\xB7\uAD50\uD658 \uC11C\uD3C9\uC740 \uAC19\uC740 \uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD55C \uB3C5\uC790\uB07C\uB9AC \uC774\uC6A9\uD574\uC694. \uCE74\uCE74\uC624\uD1A1\uC73C\uB85C \uCC45\uACFC \uCE74\uB4DC\uB97C \uBCF4\uB0B4\uB294 \uAE30\uB2A5\uC740 \uBC14\uB85C \uC4F8 \uC218 \uC788\uC5B4\uC694.</p>'.concat(btn("connect", "\uC11C\uBC84\xB7\uACC4\uC815 \uC5F0\uACB0", "", "btn", "users"));
  }
  A.connect = () => features.accountConnection && sheet("\uCE5C\uAD6C \uC11C\uBC84 \uC5F0\uACB0", form("server", field("\uC11C\uBE44\uC2A4 \uC8FC\uC18C (HTTPS)", "url", server, "url", 'required placeholder="https://\uC11C\uBE44\uC2A4\uC8FC\uC18C"'), "\uC5F0\uACB0") + (server ? loginForm() : ""));
  function loginForm() {
    return form("auth", sel("\uACC4\uC815", "mode", [["login", "\uB85C\uADF8\uC778"], ["register", "\uC0C8 \uACC4\uC815"]], "login") + field("\uC544\uC774\uB514", "handle", "", "text", 'required minlength="3" maxlength="32" autocomplete="username"') + field("\uBE44\uBC00\uBC88\uD638 (8\uC790 \uC774\uC0C1)", "password", "", "password", 'required minlength="8" autocomplete="current-password"') + field("\uC774\uB984 \xB7 \uC0C8 \uACC4\uC815\uC6A9", "name", db.profile.name), "\uACC4\uC18D");
  }
  F.server = async (d) => {
    const u = d.url.trim().replace(/\/+$/, "");
    if (!/^https:\/\//.test(u)) throw Error("HTTPS \uC8FC\uC18C\uB97C \uC785\uB825\uD574 \uC8FC\uC138\uC694.");
    await native("server", { url: u });
    server = u;
    sheet("\uACC4\uC815 \uC5F0\uACB0", loginForm());
  };
  F.auth = async (d) => {
    const a = await api(d.mode === "register" ? "register" : "login", d);
    const owner = localStorage.getItem("readmap-local-owner"), key = server + "|" + a.id;
    if (owner && owner !== key) {
      localStorage.setItem("readmap-archive:" + owner, JSON.stringify(db));
      db = Object.assign(fresh(), read("readmap-archive:" + key, {}));
    }
    auth = a;
    localStorage.setItem("readmap-account", JSON.stringify(a));
    localStorage.setItem("readmap-local-owner", key);
    db.profile.name = db.profile.name || a.name;
    save(false);
    await syncNow();
    closeSheet();
    render();
    showToast(a.name + "\uB2D8, \uC5F0\uACB0\uD588\uC5B4\uC694.");
  };
  A.logout = async () => {
    try {
      await syncNow();
      await api("logout", {});
    } catch (e) {
      throw Error("\uAE30\uB85D\uC744 \uB3D9\uAE30\uD654\uD55C \uB4A4 \uB85C\uADF8\uC544\uC6C3\uD560 \uC218 \uC788\uC5B4\uC694.");
    }
    const owner = localStorage.getItem("readmap-local-owner");
    if (owner) localStorage.setItem("readmap-archive:" + owner, JSON.stringify(db));
    auth = {};
    db = fresh();
    localStorage.removeItem("readmap-account");
    localStorage.removeItem("readmap-local-owner");
    save(false);
    resetSocial();
    widget();
    applyNotices();
    tab("home");
    showToast("\uB85C\uADF8\uC544\uC6C3\uD588\uC5B4\uC694.");
  };
  A.sync = async () => {
    await syncNow();
    render();
    showToast("\uAE30\uAE30\uC640 \uC11C\uBC84 \uAE30\uB85D\uC744 \uB9DE\uCDC4\uC5B4\uC694.");
  };
  function gate() {
    const body = accountHTML();
    return body ? panel("\uCE5C\uAD6C\uC640 \uC5F0\uACB0", body) : "";
  }
  function needAccount() {
    if (auth.token) return true;
    if (features.accountConnection) sheet("\uACC4\uC815 \uC5F0\uACB0", accountHTML());
    return false;
  }
  function feedHTML() {
    if (!auth.token) return accountHTML();
    return social.feed.map((r) => reviewCard(r, false)).join("") || empty("\uC544\uC9C1 \uD45C\uC2DC\uD560 \uB9AC\uBDF0\uAC00 \uC5C6\uC5B4\uC694.");
  }
  async function loadFeed(bid = "") {
    const kind = reviewTab === "friends" ? "friends" : "public";
    if (!auth.token || kind === "public" && !features.publicReviews) return;
    const stamp = ++feedToken;
    try {
      const r = await api("feed", { kind, bookId: bid });
      if (stamp !== feedToken) return;
      social.feed = features.publicReviews ? r.items : r.items.filter((x) => x.scope === "friends");
      for (const x of social.feed) if (x.book && !book(x.book.id)) catalog[x.book.id] = x.book;
      if (bid) sheet("\uC774 \uCC45\uC758 \uB3C5\uC790 \uB9AC\uBDF0", feedHTML());
      else if (nav[nav.length - 1].k === "reviews") render();
    } catch (e) {
      toastError(e);
    }
  }
  A.bookCommunity = async (id) => {
    if (!features.publicReviews || !needAccount()) return;
    await loadFeed(id);
  };
  A.feedActions = async (id) => {
    const r = await api("thread", { id });
    sheet("\uACF5\uAC10\uACFC \uB313\uAE00", reviewCard({ ...r.review, id: "" }, false).replace(/<div class="actions">.*?<\/div>/, "") + '<div class="actions">'.concat(btn("like", "\uACF5\uAC10 " + r.likes, id, "btn", "heart")).concat(btn("openProfile", "\uB3C5\uC790 \uBCF4\uAE30", r.review.owner, "btn small") || "").concat(btn("report", "\uC2E0\uACE0", id, "btn small"), "</div>") + r.comments.map((x) => '<p class="linecard"><b>' + esc(x.name) + "</b> " + esc(x.text) + "</p>").join("") + form("comment", field("\uB313\uAE00", "text", "", "text", 'required maxlength="1000"'), "\uB313\uAE00 \uB0A8\uAE30\uAE30", id));
  };
  A.like = async (id) => {
    await api("like", { id });
    await A.feedActions(id);
  };
  F.comment = async (d, id) => {
    await api("comment", { id, text: d.text });
    await A.feedActions(id);
  };
  A.report = (id) => sheet("\uB9AC\uBDF0 \uC2E0\uACE0", form("report", area("\uC2E0\uACE0 \uC774\uC720", "reason", "", true), "\uC2E0\uACE0 \uC811\uC218", id));
  F.report = async (d, id) => {
    await api("report", { id, reason: d.reason });
    closeSheet();
    showToast("\uC2E0\uACE0\uB97C \uC811\uC218\uD588\uC5B4\uC694.");
  };
  A.social = async () => {
    go("social");
    await reloadSocial();
  };
  async function reloadSocial() {
    if (!auth.token) return;
    Object.assign(social, await api("social"));
    if (["social", "clubs", "exchange", "letters"].includes(nav[nav.length - 1].k) && !sheetOpen) render();
  }
  V.social = () => panel("\uCC45 \uCD94\uCC9C\uD558\uAE30", btn("pickSend", "\uCE74\uCE74\uC624\uD1A1\xB7SNS\uB85C \uCC45 \uBCF4\uB0B4\uAE30", "", "btn butter", "share")) + (auth.token ? panel("\uB098\uC758 \uB3C5\uC11C \uCE5C\uAD6C", form("people", field("\uCE5C\uAD6C \uC774\uB984 \uB610\uB294 \uC544\uC774\uB514", "q", "", "text", "required"), "\uCC3E\uAE30") + social.people.map((p) => menu("openProfile", p.name + " \xB7 " + p.handle, "user", p.id)).join("") + social.incoming.map((p) => menu("accept", p.name + "\uC758 \uCE5C\uAD6C \uC694\uCCAD \uC218\uB77D", "ok", p.id)).join("") + social.friends.map((p) => menu("openProfile", p.name, "user", p.id)).join("") + btn("similar", "\uBE44\uC2B7\uD55C \uCDE8\uD5A5\uC758 \uB3C5\uC790 \uCC3E\uAE30", "", "btn small", "search") + social.similar.map((p) => menu("openProfile", p.name + " \xB7 \uACF5\uD1B5\uC73C\uB85C \uD3C9\uAC00\uD55C \uCC45 " + p.overlap + "\uAD8C", "user", p.id)).join("")) + panel("\uD568\uAED8", menu("letters", "\uCD94\uCC9C \uD3B8\uC9C0\xB7\uC694\uCCAD", "mail") + menu("exchange", "\uAD50\uD658 \uC11C\uD3C9", "pen") + menu("clubs", "\uB3C5\uC11C\uBAA8\uC784", "users")) : gate());
  A.pickSend = () => pick("\uCE5C\uAD6C\uC5D0\uAC8C \uCD94\uCC9C\uD560 \uCC45", "shareBook");
  F.people = async (d) => {
    social.people = (await api("people", { q: d.q })).items;
    render();
  };
  A.similar = async () => {
    social.similar = (await api("similar", {})).items;
    render();
    if (!social.similar.length) showToast("\uACF5\uD1B5\uC73C\uB85C \uD3C9\uAC00\uD55C \uCC45\uC774 \uC788\uB294 \uB3C5\uC790\uAC00 \uC544\uC9C1 \uC5C6\uC5B4\uC694.");
  };
  A.openProfile = async (id) => {
    social.detail = await api("profile", { id });
    go("profile", { id });
  };
  V.profile = () => {
    const d = social.detail;
    if (!d) return empty("\uB3C5\uC790 \uC815\uBCF4\uB97C \uBD88\uB7EC\uC624\uC138\uC694.");
    return panel(d.person.name, "<p>".concat(esc(d.person.handle), '</p><div class="actions">').concat(btn("friendReq", d.relation === "friend" ? "\uCE5C\uAD6C\uB85C \uC5F0\uACB0\uB428" : d.relation === "pending" ? "\uC694\uCCAD \uC911" : "\uCE5C\uAD6C \uC694\uCCAD", d.person.id, "btn butter", "users")).concat(btn("follow", d.following ? "\uD314\uB85C\uC6B0 \uD574\uC81C" : "\uD314\uB85C\uC6B0", d.person.id, "btn")).concat(btn("block", "\uCC28\uB2E8", d.person.id, "btn small danger"), "</div>")) + panel("\uACF5\uD1B5\uC73C\uB85C \uD3C9\uAC00\uD55C \uCC45", d.common.map((x) => '<p class="linecard"><b>' + esc(x.title) + "</b> \xB7 \uB098 \u2605" + x.mine + " / \uC0C1\uB300 \u2605" + x.theirs + "</p>").join("") || empty("\uACF5\uD1B5\uC73C\uB85C \uD3C9\uAC00\uD55C \uCC45\uC774 \uC5C6\uC5B4\uC694.")) + (features.publicReviews ? panel("\uACF5\uAC1C\uD55C \uB9AC\uBDF0", d.reviews.map((x) => reviewCard(x, false)).join("")) : "");
  };
  A.friendReq = async (id) => {
    await api("friend", { id });
    await A.openProfile(id);
  };
  A.accept = async (id) => {
    await api("accept", { id });
    await reloadSocial();
  };
  A.follow = async (id) => {
    await api("follow", { id });
    await A.openProfile(id);
  };
  A.block = (id) => sheet("\uC774 \uB3C5\uC790\uB97C \uCC28\uB2E8\uD560\uAE4C\uC694?", btn("doBlock", "\uCC28\uB2E8", id, "btn danger") + " " + btn("close", "\uCDE8\uC18C"));
  A.doBlock = async (id) => {
    await api("block", { id });
    closeSheet();
    await A.social();
  };
  function friendsSelect() {
    return sel("\uBC1B\uB294 \uCE5C\uAD6C", "person", social.friends.map((x) => [x.id, x.name]), "");
  }
  function socialTab(k) {
    return async () => {
      if (!needAccount()) return;
      go(k);
      await reloadSocial();
    };
  }
  A.letters = socialTab("letters");
  A.exchange = socialTab("exchange");
  A.clubs = socialTab("clubs");
  V.letters = () => panel("\uCC45\uD3B8\uC9C0", btn("pickLetter", "\uCD94\uCC9C \uD3B8\uC9C0", "", "btn butter", "mail") + " " + btn("requestLetter", "\uC870\uAC74\uC73C\uB85C \uCD94\uCC9C \uC694\uCCAD", "", "btn small") + social.letters.map((l) => '<article class="linecard"><b>'.concat(esc(l.fromName), " \u2192 ").concat(esc(l.toName), "</b><p>").concat(esc(l.kind)).concat(l.book ? " \xB7 " + esc(l.book.title) : "", '</p><p class="content">').concat(esc(l.text), '</p><div class="actions">').concat(l.book ? btn("letterBook", "\uB0B4 \uC11C\uC7AC\uC5D0 \uB2F4\uAE30", l.id, "btn small") : "").concat(l.from !== auth.id ? btn("replyLetter", "\uB2F5\uC7A5\xB7\uC644\uB3C5 \uC18C\uC2DD", l.id, "btn small", "mail") : "", "</div></article>")).join(""));
  function hasFriends() {
    if (social.friends.length) return true;
    showToast("\uBA3C\uC800 \uCE5C\uAD6C\uB97C \uCD94\uAC00\uD574 \uC8FC\uC138\uC694.");
    return false;
  }
  A.pickLetter = () => {
    if (hasFriends()) pick("\uCD94\uCC9C\uD560 \uCC45", "letterBookPick");
  };
  A.letterBookPick = (id) => sheet("\uCC45 \uCD94\uCC9C \uD3B8\uC9C0", form("letter", friendsSelect() + area("\uC774 \uCC45\uC744 \uACE0\uB978 \uC774\uC720", "text", "", true), "\uD3B8\uC9C0 \uBCF4\uB0B4\uAE30", id));
  A.requestLetter = () => {
    if (hasFriends()) sheet("\uCC45 \uCD94\uCC9C \uC694\uCCAD", form("letter", friendsSelect() + area("\uC5B4\uB5A4 \uCC45\uC744 \uCC3E\uACE0 \uC788\uB098\uC694?", "text", "", true), "\uC694\uCCAD \uBCF4\uB0B4\uAE30"));
  };
  F.letter = async (d, id) => {
    const b = book(id);
    await api("letter", { to: d.person, text: d.text, kind: b ? "\uCD94\uCC9C \uD3B8\uC9C0" : "\uCD94\uCC9C \uC694\uCCAD", book: b || null });
    closeSheet();
    await reloadSocial();
    showToast("\uBCF4\uB0C8\uC5B4\uC694.");
  };
  A.letterBook = (id) => {
    const l = social.letters.find((x) => x.id === id);
    if (l && l.book) {
      ownBook(l.book);
      setStatus(l.book.id, "wish");
    }
  };
  A.replyLetter = (id) => {
    const l = social.letters.find((x) => x.id === id);
    sheet("\uB2F5\uC7A5 \uBCF4\uB0B4\uAE30", form("replyLetter", sel("\uB2F5\uC7A5 \uC885\uB958", "kind", ["\uB2F5\uC7A5", "\uC644\uB3C5 \uC18C\uC2DD"], "\uB2F5\uC7A5") + area("\uBA54\uC2DC\uC9C0", "text", "", true), "\uBCF4\uB0B4\uAE30", id));
  };
  F.replyLetter = async (d, id) => {
    const l = social.letters.find((x) => x.id === id);
    await api("letter", { to: l.from, kind: d.kind, book: l.book, text: d.text });
    closeSheet();
    await reloadSocial();
  };
  V.exchange = () => panel("\uB458\uC774 \uC4F0\uB294 \uAD50\uD658 \uC11C\uD3C9", btn("newExchange", "\uD568\uAED8 \uC77D\uC744 \uCC45 \uC120\uD0DD", "", "btn butter", "plus") + social.exchanges.map((x) => '<article class="linecard"><b>'.concat(esc(x.book.title), '</b><p class="hint">').concat(esc(x.otherName), " \xB7 ").concat(x.open ? "\uB450 \uC0AC\uB78C\uC758 \uC11C\uD3C9\uC774 \uC5F4\uB838\uC5B4\uC694." : "\uB458 \uB2E4 \uC791\uC131\uD558\uBA74 \uC11C\uB85C\uC758 \uC11C\uD3C9\uC774 \uC5F4\uB824\uC694.", "</p>").concat(x.mine ? '<p class="content">\uB098 \xB7 ' + esc(x.mine) + "</p>" : "").concat(x.open ? '<p class="content">' + esc(x.otherName) + " \xB7 " + esc(x.other) + "</p>" : btn("exchangeAnswer", x.mine ? "\uB0B4 \uC11C\uD3C9 \uC218\uC815" : "\uB0B4 \uC11C\uD3C9 \uC4F0\uAE30", x.id, "btn small"), "</article>")).join(""));
  A.newExchange = () => {
    if (hasFriends()) pick("\uD568\uAED8 \uC77D\uC744 \uCC45", "exchangeBook");
  };
  A.exchangeBook = (id) => sheet("\uAD50\uD658 \uC11C\uD3C9 \uCD08\uB300", form("exchangeBook", friendsSelect(), "\uCD08\uB300", id));
  F.exchangeBook = async (d, id) => {
    await api("exchange", { to: d.person, book: book(id) });
    closeSheet();
    await reloadSocial();
  };
  A.exchangeAnswer = (id) => {
    const x = social.exchanges.find((x2) => x2.id === id);
    sheet(x.book.title, form("exchangeAnswer", area("\uB098\uC758 \uC11C\uD3C9", "body", x.mine, true), "\uC800\uC7A5", id));
  };
  F.exchangeAnswer = async (d, id) => {
    await api("exchange-answer", { id, text: d.body });
    closeSheet();
    await reloadSocial();
  };
  V.clubs = () => panel("\uB098\uC758 \uB3C5\uC11C\uBAA8\uC784", btn("newClub", "\uBAA8\uC784 \uB9CC\uB4E4\uAE30", "", "btn butter", "plus") + " " + btn("joinClub", "\uCD08\uB300 \uCF54\uB4DC\uB85C \uCC38\uC5EC", "", "btn small") + social.clubs.map((c) => menu("openClub", c.title, "users", c.id)).join(""));
  A.newClub = () => sheet("\uB3C5\uC11C\uBAA8\uC784 \uB9CC\uB4E4\uAE30", form("newClub", field("\uBAA8\uC784 \uC774\uB984", "title", "", "text", 'required maxlength="80"'), "\uB9CC\uB4E4\uAE30"));
  F.newClub = async (d) => {
    const c = await api("club-new", d);
    closeSheet();
    await A.openClub(c.id);
  };
  A.joinClub = () => sheet("\uBAA8\uC784 \uCC38\uC5EC", form("joinClub", field("\uCD08\uB300 \uCF54\uB4DC", "code", "", "text", "required"), "\uCC38\uC5EC"));
  F.joinClub = async (d) => {
    const c = await api("club-join", d);
    closeSheet();
    await A.openClub(c.id);
  };
  A.openClub = async (id) => {
    social.club = await api("club", { id });
    if (nav[nav.length - 1].k !== "club") go("club", { id });
    else {
      closeSheet();
      render();
    }
  };
  V.club = () => {
    const c = social.club;
    if (!c) return empty("\uBAA8\uC784\uC744 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");
    return panel(c.title, '<p class="hint">'.concat(c.count, "\uBA85 \xB7 \uCD08\uB300 \uCF54\uB4DC ").concat(esc(c.code), '</p><div class="actions">').concat(btn("clubInvite", "\uCD08\uB300 \uACF5\uC720", c.code, "btn", "share")).concat(btn("pickCandidate", "\uB2E4\uC74C \uCC45 \uC81C\uC548", "", "btn butter", "plus"), "</div>")) + panel("\uB2E4\uC74C \uCC45 \uD22C\uD45C", c.votes.map((v) => '<p class="linecard">'.concat(esc(v.title), " \xB7 ").concat(v.count, "\uD45C ").concat(btn("vote", v.mine ? "\uD22C\uD45C \uCDE8\uC18C" : "\uD22C\uD45C", v.id, "btn small"), "</p>")).join("") || empty("\uAC19\uC774 \uC77D\uC744 \uCC45\uC744 \uC81C\uC548\uD574 \uC8FC\uC138\uC694.")) + panel("\uC774\uBC88 \uC8FC \uD568\uAED8 \uC77D\uAE30", (c.plan ? "<p>" + esc(c.plan) + "</p>" : "") + (c.owner === auth.id ? btn("clubPlan", "\uC8FC\uCC28\uBCC4 \uBAA9\uD45C \uC815\uD558\uAE30", "", "btn small") : "") + form("chapter", field("\uB0B4\uAC00 \uC77D\uC740 \uC7A5", "chapter", c.chapter, "number", 'min="0" max="9999" required'), "\uC9C4\uB3C4 \uBC18\uC601")) + panel("\uC7A5\uBCC4 \uD1A0\uB860", btn("clubPost", "\uAE00\uC4F0\uAE30", "", "btn small", "pen") + c.posts.map((p) => '<article class="linecard"><small>' + esc(p.name) + " \xB7 " + p.chapter + '\uC7A5</small><p class="content">' + esc(p.text) + "</p></article>").join("") + '<p class="hint">\uB0B4\uAC00 \uC77D\uC740 \uC7A5\uAE4C\uC9C0\uC758 \uAE00\uB9CC \uBCF4\uC5EC\uC694.</p>');
  };
  A.clubInvite = (id) => native("share", { text: "\uC77D\uC744\uC9C0\uB3C4 \uB3C5\uC11C\uBAA8\uC784\uC5D0 \uCD08\uB300\uD574\uC694. \uBAA8\uC784 \uCC38\uC5EC \uCF54\uB4DC " + id });
  A.pickCandidate = () => pick("\uB2E4\uC74C \uCC45 \uC81C\uC548", "candidate");
  A.candidate = async (id) => {
    await api("club-action", { id: social.club.id, act: "candidate", book: book(id) });
    await A.openClub(social.club.id);
  };
  A.vote = async (id) => {
    await api("club-action", { id: social.club.id, act: "vote", candidate: id });
    await A.openClub(social.club.id);
  };
  A.clubPlan = () => sheet("\uC8FC\uCC28\uBCC4 \uC77D\uAE30 \uBAA9\uD45C", form("clubPlan", area("\uC8FC\uBCC4 \uB0A0\uC9DC\uC640 \uBD84\uB7C9", "plan", social.club.plan, true), "\uBAA9\uD45C \uC800\uC7A5"));
  F.clubPlan = async (d) => {
    await api("club-action", { id: social.club.id, act: "plan", plan: d.plan });
    await A.openClub(social.club.id);
  };
  F.chapter = async (d) => {
    await api("club-action", { id: social.club.id, act: "progress", chapter: num(d.chapter, 0, 9999) });
    await A.openClub(social.club.id);
  };
  A.clubPost = () => sheet("\uBAA8\uC784 \uD1A0\uB860", form("clubPost", field("\uC774 \uAE00\uC774 \uB2E4\uB8E8\uB294 \uC7A5", "chapter", social.club.chapter, "number", 'min="0" max="9999" required') + area("\uB0B4\uC6A9", "text", "", true), "\uAC8C\uC2DC"));
  F.clubPost = async (d) => {
    await api("club-action", { id: social.club.id, act: "post", chapter: num(d.chapter), text: d.text });
    await A.openClub(social.club.id);
  };
  boot().catch(() => {
    $("#page").innerHTML = '<section class="panel"><h2>\uCC45\uC7A5\uC744 \uC5F4\uC9C0 \uBABB\uD588\uC5B4\uC694.</h2><p>\uC571\uC744 \uB2E4\uC2DC \uC5F4\uC5B4\uC8FC\uC138\uC694.</p></section>';
  }).then(() => {
    if (window.Readmap && Readmap.contentReady) Readmap.contentReady();
  });
})();
