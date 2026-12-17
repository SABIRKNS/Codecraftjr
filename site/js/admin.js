/* CodeSprouts admin dashboard. Only accounts listed in the Firestore "admins" collection can use it. */
var $=function(s,r){return (r||document).querySelector(s)};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var Cloud=null,ME=null,KIDS=[],USERS={},SITE={};
var BANDN={a:"Sparks (5-8)",b:"Explorers (9-11)",c:"Builders (12-20)"};
function msg(t,c){var m=$("#msg");m.hidden=!t;m.textContent=t||"";m.className="msg"+(c?" "+c:"")}
function total(b){var n=0;COURSE[b].forEach(function(u){n+=u.items.length});return n}
function doneN(k){return Object.keys(k.done||{}).length}
function ago(ts){if(!ts)return "never";var d=Math.floor((Date.now()-ts)/864e5);return d<=0?"today":d===1?"yesterday":d+" days ago"}
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,",")}

async function boot(){
 var fb=(window.CS_CONFIG||{}).firebase||{};
 if(window.CS_MOCKCLOUD)Cloud=window.CS_MOCKCLOUD;
 else if(fb.apiKey&&fb.projectId&&window.FirebaseCloud){Cloud=window.FirebaseCloud;Cloud.init(fb)}
 if(!Cloud){$("#login").hidden=false;$("#amsg").hidden=false;$("#amsg").textContent="Firebase is not set up yet. Paste your Firebase details into site-config.js first.";$("#ago").disabled=true;return}
 Cloud.onAuth(onAuth)}
async function onAuth(u){
 $("#login").hidden=!!u;$("#noadmin").hidden=true;$("#app").hidden=true;$("#out").hidden=!u;$("#who").textContent=u?u.email:"";
 if(!u)return;ME=u;
 var ok=false;try{ok=await Cloud.admin.isAdmin(u.uid)}catch(e){ok=false}
 if(!ok){$("#uid").textContent=u.uid;$("#noadmin").hidden=false;return}
 $("#app").hidden=false;await refresh()}
$("#ago").onclick=async function(){var m=$("#amsg");m.hidden=true;try{await Cloud.signIn($("#ae").value.trim(),$("#ap").value)}catch(e){m.hidden=false;m.textContent="Could not sign in. Check the email and password."}};
$("#out").onclick=function(){Cloud.signOut()};
document.querySelectorAll(".tabs button").forEach(function(b){b.onclick=function(){
 document.querySelectorAll(".tabs button").forEach(function(x){x.className="btn alt"});b.className="btn";
 ["ov","ln","ct","st"].forEach(function(t){$("#s-"+t).hidden=t!==b.dataset.t})}});

async function refresh(){
 msg("Loading...");
 try{KIDS=await Cloud.admin.listKids();var us=await Cloud.admin.listUsers();USERS={};us.forEach(function(u){USERS[u.id]=u});SITE=await Cloud.siteConfig()||{}}
 catch(e){msg("Could not load data: "+((e&&e.code)||"error")+". Check the Firestore rules were published.","bad");return}
 msg("");renderOv();renderLn();renderCt();renderSt()}

function kpi(box,n,l){var d=el("div","kpi");d.appendChild(el("b",null,String(n)));d.appendChild(el("span",null,l));box.appendChild(d)}
function renderOv(){var s=$("#s-ov");s.innerHTML="";
 var now=Date.now(),a7=KIDS.filter(function(k){return k.lastActive&&now-k.lastActive<7*864e5}).length,a30=KIDS.filter(function(k){return k.lastActive&&now-k.lastActive<30*864e5}).length;
 var xp=KIDS.reduce(function(t,k){return t+(k.xp||0)},0),calm=KIDS.filter(function(k){return k.mode==="calm"}).length;
 var acts=KIDS.reduce(function(t,k){return t+doneN(k)},0);
 var kp=el("div","kpis");kpi(kp,Object.keys(USERS).length,"Parent accounts");kpi(kp,KIDS.length,"Learners");kpi(kp,a7,"Active in 7 days");kpi(kp,a30,"Active in 30 days");kpi(kp,calm,"Calm mode learners");kpi(kp,fmt(acts),"Activities completed");kpi(kp,fmt(xp),"Total XP");s.appendChild(kp);
 var c=el("div","card");c.appendChild(el("h3",null,"Learners by level and average progress"));
 var t=el("table");t.innerHTML="<tr><th>Level</th><th>Learners</th><th>Average completion</th></tr>";
 ["a","b","c"].forEach(function(b){var ks=KIDS.filter(function(k){return k.band===b});var avg=ks.length?ks.reduce(function(x,k){return x+doneN(k)},0)/ks.length/total(b):0;
  var r=el("tr");r.appendChild(el("td",null,BANDN[b]));r.appendChild(el("td",null,String(ks.length)));var td=el("td");var bar=el("div","bar");var i=el("i");i.style.width=Math.round(avg*100)+"%";bar.appendChild(i);td.appendChild(bar);td.appendChild(el("span","small",Math.round(avg*100)+"%"));r.appendChild(td);t.appendChild(r)});
 c.appendChild(t);s.appendChild(c)}

var lnQ="",lnB="";
function renderLn(){var s=$("#s-ln");s.innerHTML="";
 var bar=el("div","row");var q=el("input");q.placeholder="Search name or parent email";q.value=lnQ;q.oninput=function(){lnQ=q.value;draw()};bar.appendChild(q);
 var sel=el("select");[["","All levels"],["a","Sparks"],["b","Explorers"],["c","Builders"]].forEach(function(o){var op=el("option",null,o[1]);op.value=o[0];sel.appendChild(op)});sel.value=lnB;sel.onchange=function(){lnB=sel.value;draw()};bar.appendChild(sel);
 var ex=el("button","btn alt","Download CSV");ex.onclick=csv;bar.appendChild(ex);var rf=el("button","btn alt","Refresh");rf.onclick=refresh;bar.appendChild(rf);s.appendChild(bar);
 var card=el("div","card scroll");card.style.marginTop="12px";s.appendChild(card);
 function draw(){card.innerHTML="";var t=el("table");t.innerHTML="<tr><th>Learner</th><th>Parent</th><th>Level</th><th>Mode</th><th>Progress</th><th>XP</th><th>Last active</th><th></th></tr>";
  KIDS.filter(function(k){var p=(USERS[k.uid]||{}).email||"";return (!lnB||k.band===lnB)&&(!lnQ||(k.name||"").toLowerCase().indexOf(lnQ.toLowerCase())>-1||p.toLowerCase().indexOf(lnQ.toLowerCase())>-1)})
  .sort(function(a,b){return (b.lastActive||0)-(a.lastActive||0)}).forEach(function(k){
   var r=el("tr");r.appendChild(el("td",null,k.name||"?"));r.appendChild(el("td",null,(USERS[k.uid]||{}).email||k.uid));r.appendChild(el("td",null,BANDN[k.band]||"-"));
   var m=el("td");m.appendChild(el("span","tag",k.mode==="calm"?"Calm":"Standard"));if(k.disabled)m.appendChild(el("span","tag"," Paused"));r.appendChild(m);
   var td=el("td");var b=el("div","bar");var i=el("i");var tt=total(k.band)||1;i.style.width=Math.round(doneN(k)/tt*100)+"%";b.appendChild(i);td.appendChild(b);td.appendChild(el("span","small",doneN(k)+"/"+tt));r.appendChild(td);
   r.appendChild(el("td",null,String(k.xp||0)));r.appendChild(el("td",null,ago(k.lastActive)));
   var a=el("td");var v=el("button","btn alt","Manage");v.onclick=function(){manage(k)};a.appendChild(v);r.appendChild(a);t.appendChild(r)});
  card.appendChild(t);if(!KIDS.length)card.appendChild(el("p","small","No learners yet."))}
 draw()}
function csv(){var rows=[["learner","parent_email","level","mode","activities_done","xp","last_active","paused"]];
 KIDS.forEach(function(k){rows.push([k.name,(USERS[k.uid]||{}).email||"",k.band,k.mode,doneN(k),k.xp||0,k.lastActive?new Date(k.lastActive).toISOString():"",k.disabled?"yes":"no"])});
 var txt=rows.map(function(r){return r.map(function(c){return '"'+String(c==null?"":c).replace(/"/g,'""')+'"'}).join(",")}).join("\n");
 var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"text/csv"}));a.download="codesprouts-learners.csv";document.body.appendChild(a);a.click();a.remove()}

function modal(on){$("#modal").classList.toggle("on",on)}
$("#modal").onclick=function(e){if(e.target.id==="modal")modal(false)};
function manage(k){var b=$("#mbox");b.innerHTML="";
 b.appendChild(el("h3",null,k.name));b.appendChild(el("p","small",((USERS[k.uid]||{}).email||k.uid)+" · "+(BANDN[k.band]||"")+" · "+(k.mode==="calm"?"Calm":"Standard")));
 b.appendChild(el("p",null,doneN(k)+" of "+total(k.band)+" activities · "+(k.xp||0)+" XP · last active "+ago(k.lastActive)));
 (COURSE[k.band]||[]).forEach(function(u){var n=u.items.filter(function(i){return (k.done||{})[i.k]}).length;b.appendChild(el("div","small",u.u+": "+n+"/"+u.items.length))});
 var r=el("div","row");r.style.marginTop="14px";
 var p=el("button","btn alt",k.disabled?"Resume learner":"Pause learner");p.onclick=function(){act(k,{disabled:!k.disabled},p)};r.appendChild(p);
 var rs=el("button","btn alt","Reset progress");rs.onclick=function(){if(rs.dataset.s)act(k,{xp:0,done:{}},rs);else{rs.dataset.s=1;rs.textContent="Click again to confirm"}};r.appendChild(rs);
 var dl=el("button","btn bad","Delete learner");dl.onclick=async function(){if(!dl.dataset.s){dl.dataset.s=1;dl.textContent="Click again to delete for good";return}
  try{await Cloud.admin.deleteKid(k.uid,k.id);modal(false);await refresh()}catch(e){msg("Could not delete.","bad")}};r.appendChild(dl);
 var cl=el("button","btn alt","Close");cl.onclick=function(){modal(false)};r.appendChild(cl);b.appendChild(r);modal(true)}
async function act(k,patch,btn){btn.disabled=true;try{await Cloud.admin.updateKid(k.uid,k.id,patch);modal(false);await refresh();msg("Saved.","good")}catch(e){msg("Could not save.","bad")}btn.disabled=false}

function renderCt(){var s=$("#s-ct");s.innerHTML="";
 ["a","b","c"].forEach(function(b){var ks=KIDS.filter(function(k){return k.band===b});var c=el("div","card scroll");c.appendChild(el("h3",null,BANDN[b]+" · "+ks.length+" learners"));
  var t=el("table");t.innerHTML="<tr><th>Activity</th><th>Completed by</th><th></th></tr>";
  COURSE[b].forEach(function(u){var h=el("tr");var th=el("td",null,u.u);th.colSpan=3;th.style.fontWeight="700";h.appendChild(th);t.appendChild(h);
   u.items.forEach(function(it){var n=ks.filter(function(k){return (k.done||{})[it.k]}).length;var r=el("tr");r.appendChild(el("td",null,it.t));r.appendChild(el("td",null,n+(ks.length?" ("+Math.round(n/ks.length*100)+"%)":"")));
    var td=el("td");var bar=el("div","bar");var i=el("i");i.style.width=(ks.length?Math.round(n/ks.length*100):0)+"%";bar.appendChild(i);td.appendChild(bar);r.appendChild(td);t.appendChild(r)})});
  c.appendChild(t);s.appendChild(c)});
 s.insertBefore(el("p","small","Activities that few learners finish may be too hard or unclear. Check them first."),s.firstChild)}

function renderSt(){var s=$("#s-st");s.innerHTML="";
 var c=el("div","card");c.appendChild(el("h3",null,"Site settings"));
 function field(label,id,val,ph,type){var l=el("label","f",label);l.htmlFor=id;c.appendChild(l);var i=el("input");i.id=id;i.value=val||"";i.placeholder=ph||"";i.style.width="100%";if(type)i.type=type;c.appendChild(i);return i}
 var ads=document.createElement("label");ads.className="row";var ck=el("input");ck.type="checkbox";ck.id="adsOn";ck.checked=!!SITE.adsEnabled;ads.appendChild(ck);ads.appendChild(document.createTextNode(" Show ads (website and Android app)"));c.appendChild(ads);
 field("AdSense publisher ID (website)","adClient",SITE.adsenseClient,"ca-pub-1234567890123456");
 field("AdSense ad unit ID (display ad, numbers only)","adSlot",SITE.adsenseSlot,"1234567890");
 field("AdMob banner ad unit ID (Android app)","admobId",SITE.admobBannerId,"ca-app-pub-1234567890123456/1234567890");
 var l=el("label","f","Announcement shown at the top of the course map (leave empty for none)");l.htmlFor="ann";c.appendChild(l);var ta=el("textarea");ta.id="ann";ta.rows=2;ta.style.width="100%";ta.value=SITE.announcement||"";c.appendChild(ta);
 var sv=el("button","btn","Save settings");sv.style.marginTop="12px";sv.onclick=async function(){
  var cl=$("#adClient").value.trim(),sl=$("#adSlot").value.trim(),am=$("#admobId").value.trim();
  if(cl&&!/^ca-pub-\d+$/.test(cl)){msg("The AdSense publisher ID should look like ca-pub-1234567890123456.","bad");return}
  if(sl&&!/^\d+$/.test(sl)){msg("The AdSense ad unit ID should be numbers only.","bad");return}
  if(am&&!/^ca-app-pub-\d+\/\d+$/.test(am)){msg("The AdMob ad unit ID should look like ca-app-pub-1234567890123456/1234567890.","bad");return}
  try{await Cloud.admin.setConfig({adsEnabled:$("#adsOn").checked,adsenseClient:cl,adsenseSlot:sl,admobBannerId:am,announcement:$("#ann").value.trim()});msg("Settings saved. Learners see them next time they open the app.","good");SITE=await Cloud.siteConfig()}catch(e){msg("Could not save settings.","bad")}};
 c.appendChild(sv);s.appendChild(c);
 var n=el("div","card");n.appendChild(el("h3",null,"Ad rules in this app"));
 ["Every ad request is tagged as child-directed (non-personalised).","Ads appear only in the grown-ups area and at the bottom of the course map. They never appear inside lessons, missions or quizzes, and never to Calm mode learners.","On Android, the website's AdSense is switched off and a native AdMob banner shows only in the grown-ups area.","Also set your AdSense site and your AdMob app to child-directed treatment in their own dashboards, and add the admin-approved privacy notice (privacy.html)."].forEach(function(t){var p=el("p","small",t);p.style.margin="0 0 6px";n.appendChild(p)});s.appendChild(n)}
boot();
