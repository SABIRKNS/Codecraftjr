/* CodeSprouts app: accounts, learner profiles, progress sync, calm mode, ads. Lessons live in content.js, the engine in engine.js. */
var EMO=/[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2B00}-\u{2BFF}\uFE0F]/gu;
var DEFSET={theme:"auto",size:1,hideXP:false,noEmoji:false,instant:false};
function defState(){return{name:"",band:"",mode:"standard",xp:0,done:{},set:Object.assign({},DEFSET)}}
var S=defState();
function clean(x){return (S.set&&S.set.noEmoji&&typeof x==="string")?x.replace(EMO,"").replace(/\s{2,}/g," ").trim():x}
var $=function(s,r){return (r||document).querySelector(s)};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=clean(x);return e}
var CFG=window.CS_CONFIG||{},Cloud=null,SITE={},CTX={uid:null,email:null,kid:null,guest:false,kids:[]};
var BANDS={a:{n:"Sparks",ages:"5-8",d:"Guide a robot with picture commands. No typing needed."},b:{n:"Explorers",ages:"9-11",d:"Write your first real code and see it run."},c:{n:"Builders",ages:"12-20",d:"Functions, loops and real mini-projects. Also good for older beginners."}};
var CALM=function(){return S.mode==="calm"};

/* ---------- storage and sync ---------- */
function skey(){return "cs3:"+(CTX.uid||"guest")+":"+(CTX.kid||"local")}
function loadLocal(){try{var r=localStorage.getItem(skey());if(r)return JSON.parse(r)}catch(e){}return null}
var syncT=0;
function save(){try{localStorage.setItem(skey(),JSON.stringify(S))}catch(e){}schedSync()}
function schedSync(){if(!Cloud||!CTX.uid||!CTX.kid)return;clearTimeout(syncT);syncT=setTimeout(syncNow,1200)}
function syncNow(){if(!Cloud||!CTX.uid||!CTX.kid)return;
 Cloud.saveKid(CTX.uid,CTX.kid,{name:S.name,band:S.band,mode:S.mode,xp:S.xp,done:S.done,set:S.set,lastActive:Date.now()}).catch(function(){})}
document.addEventListener("visibilitychange",function(){if(document.hidden)syncNow()});

/* ---------- overlays ---------- */
function hideAll(){document.querySelectorAll(".ov").forEach(function(o){o.classList.remove("on")})}
function showOv(id){hideAll();$("#"+id).classList.add("on");window.scrollTo(0,0)}
function applySettings(){
 var b=document.body;b.classList.toggle("calm",CALM());b.classList.toggle("noemo",!!S.set.noEmoji);
 ["th-soft","th-dark","th-hc","auto"].forEach(function(c){b.classList.remove(c)});
 b.classList.add(S.set.theme==="auto"?"auto":"th-"+S.set.theme);
 document.documentElement.style.fontSize=(16*(S.set.size||1))+"px";
 $("#xp").style.display=S.set.hideXP?"none":""}

/* ---------- auth ---------- */
var authMode="in";
function setAuthMode(m){authMode=m;$("#t-in").className="btn"+(m==="in"?"":" alt");$("#t-up").className="btn"+(m==="up"?"":" alt");
 $("#authgo").textContent=m==="in"?"Sign in":"Create account";$("#agel").hidden=m==="in";$("#forgot").hidden=m!=="in";$("#pw").autocomplete=m==="in"?"current-password":"new-password";amsg("")}
function amsg(t){var m=$("#authmsg");m.hidden=!t;m.textContent=t||""}
function authErr(e){var c=(e&&e.code)||"";
 if(/invalid-credential|wrong-password|user-not-found/.test(c))return "That email or password is not right.";
 if(/email-already/.test(c))return "That email already has an account. Try signing in.";
 if(/weak-password/.test(c))return "The password is too short. Use 6 or more characters.";
 if(/invalid-email/.test(c))return "That email does not look right.";
 if(/network/.test(c))return "No internet connection. Try again.";
 if(/too-many/.test(c))return "Too many tries. Wait a few minutes.";
 return "Something went wrong. Try again."}
function showAuth(){showOv("auth");setAuthMode("in");if(!Cloud){
  document.querySelectorAll("#auth label,#auth input.s,#authgo,#forgot,.tabs2").forEach(function(n){n.hidden=true});
  amsg("Accounts are not switched on yet. You can continue without an account.")}
 if(window.Ads)Ads.slot($("#adAuth"))}
$("#t-in").onclick=function(){setAuthMode("in")};$("#t-up").onclick=function(){setAuthMode("up")};
$("#authgo").onclick=async function(){
 var em=$("#em").value.trim(),pw=$("#pw").value;if(!em||!pw){amsg("Type your email and password.");return}
 if(authMode==="up"&&!$("#age18").checked){amsg("A parent or guardian aged 18 or over must make the account.");return}
 $("#authgo").disabled=true;amsg("Please wait...");
 try{if(authMode==="in")await Cloud.signIn(em,pw);else await Cloud.signUp(em,pw);amsg("")}catch(e){amsg(authErr(e))}
 $("#authgo").disabled=false};
$("#forgot").onclick=async function(){var em=$("#em").value.trim();if(!em){amsg("Type your email first, then press Forgot password.");return}
 try{await Cloud.resetPw(em);amsg("If that email has an account, a reset link is on its way.")}catch(e){amsg(authErr(e))}};
$("#guest").onclick=function(){CTX.guest=true;CTX.uid=null;CTX.kid="local";var l=loadLocal();
 if(l){S=Object.assign(defState(),l);S.set=Object.assign({},DEFSET,S.set);startLearner(null)}else openForm(null)};
function onAuth(u){
 if(u){CTX.uid=u.uid;CTX.email=u.email;CTX.guest=false;showKids()}
 else{CTX.uid=null;CTX.email=null;CTX.kid=null;if(!CTX.guest)showAuth()}}
async function signOutNow(){syncNow();try{if(Cloud&&CTX.uid)await Cloud.signOut()}catch(e){}CTX.guest=false;CTX.uid=null;CTX.kid=null;S=defState();applySettings();showAuth()}

/* ---------- learner profiles ---------- */
async function showKids(){
 showOv("kids");$("#kidsWho").textContent="Signed in as "+CTX.email;var box=$("#kidList");box.innerHTML="";box.appendChild(el("p","small","Loading..."));
 try{CTX.kids=await Cloud.listKids(CTX.uid)}catch(e){box.innerHTML="";box.appendChild(el("p","msg no","Could not load learners. Check your internet and try again."));return}
 box.innerHTML="";
 if(!CTX.kids.length){box.appendChild(el("p",null,"No learners yet. Add the first one."))}
 CTX.kids.forEach(function(k){var c=el("div","card kid");var d=el("div");d.appendChild(el("b",null,k.name));
  d.appendChild(el("div","small",(BANDS[k.band]?BANDS[k.band].n+" (ages "+BANDS[k.band].ages+")":"")+(k.mode==="calm"?" · Calm mode":"")+(k.disabled?" · Paused":"")));
  c.appendChild(d);var b=el("button","btn",k.disabled?"Paused":"Open");b.disabled=!!k.disabled;
  b.onclick=function(){CTX.kid=k.id;startLearner(k)};c.appendChild(b);box.appendChild(c)})}
$("#addKid").onclick=function(){openForm(null)};
$("#kOut").onclick=signOutNow;

/* learner form */
var pickBand="",editing=false;
function openForm(existing){
 editing=!!existing;showOv("onb");$("#onbTitle").textContent=existing?"Change learner":"Add a learner";
 var bx=$("#bands");bx.innerHTML="";pickBand=existing?existing.band:"";
 ["a","b","c"].forEach(function(k){var b=el("button","pick");b.appendChild(el("b",null,BANDS[k].n+" · ages "+BANDS[k].ages));b.appendChild(el("div","small",BANDS[k].d+" ("+flat(k).length+" activities)"));
  b.onclick=function(){pickBand=k;bx.querySelectorAll(".pick").forEach(function(x){x.classList.remove("sel")});b.classList.add("sel");chk()};
  if(pickBand===k)b.classList.add("sel");bx.appendChild(b)});
 $("#nm").value=existing?existing.name:"";$("#calmChk").checked=existing?existing.mode==="calm":false;chk()}
function chk(){$("#go").disabled=!($("#nm").value.trim()&&pickBand)}
$("#nm").oninput=chk;
$("#onbCancel").onclick=function(){if(editing)startLearner(null,true);else if(CTX.guest)showAuth();else showKids()};
$("#go").onclick=async function(){
 var name=$("#nm").value.trim(),mode=$("#calmChk").checked?"calm":"standard";
 if(editing){S.name=name;S.band=pickBand;if(S.mode!==mode){S.mode=mode;if(mode==="calm")calmDefaults()}save();startLearner(null,true);return}
 if(CTX.guest){S=defState();S.name=name;S.band=pickBand;S.mode=mode;if(mode==="calm")calmDefaults();save();startLearner(null,true);return}
 $("#go").disabled=true;
 try{var set=Object.assign({},DEFSET);if(mode==="calm"){set.theme="soft";set.hideXP=true}
  var id=await Cloud.createKid(CTX.uid,{name:name,band:pickBand,mode:mode,set:set});CTX.kid=id;
  startLearner({id:id,name:name,band:pickBand,mode:mode,xp:0,done:{},set:set})}
 catch(e){showKids()}
 $("#go").disabled=false};
function calmDefaults(){S.set.theme="soft";S.set.hideXP=true}

function startLearner(kid,keep){
 if(!keep){
  var local=loadLocal();S=Object.assign(defState(),local||{});
  if(kid){S.name=kid.name;S.band=kid.band;S.mode=kid.mode||"standard";S.xp=Math.max(S.xp||0,kid.xp||0);S.done=Object.assign({},S.done,kid.done||{});
   if(kid.set)S.set=Object.assign({},DEFSET,S.set,kid.set);if(!local&&S.mode==="calm"&&!kid.set)calmDefaults()}}
 S.set=Object.assign({},DEFSET,S.set);
 hideAll();applySettings();CUR=null;renderAll();showTab("learn");save()}

/* ---------- comfort settings ---------- */
$("#cbtn").onclick=function(){if(!S.band)return;$("#cTheme").value=S.set.theme;$("#cSize").value=String(S.set.size);$("#cXp").checked=!S.set.hideXP;$("#cEmo").checked=!S.set.noEmoji;$("#cInst").checked=!!S.set.instant;$("#cCalm").checked=CALM();showOv("comfort")};
$("#cDone").onclick=function(){
 S.set.theme=$("#cTheme").value;S.set.size=parseFloat($("#cSize").value)||1;S.set.hideXP=!$("#cXp").checked;S.set.noEmoji=!$("#cEmo").checked;S.set.instant=$("#cInst").checked;
 var wasCalm=CALM();S.mode=$("#cCalm").checked?"calm":"standard";
 if(S.mode==="calm"&&!wasCalm){S.set.theme="soft";S.set.hideXP=true}
 save();hideAll();applySettings();renderAll();if(CUR===null)showTab("learn")};
$("#brk").onclick=function(){showOv("brkov")};$("#brkok").onclick=function(){hideAll()};

/* ---------- grown-up gate ---------- */
var gateOk=0,gateAns=0,gateCb=null;
function gate(cb){if(Date.now()-gateOk<10*60*1000){cb();return}
 var a=7+Math.floor(Math.random()*8),b=6+Math.floor(Math.random()*8);gateAns=a+b;gateCb=cb;$("#gq").textContent="What is "+a+" + "+b+"?";$("#ga").value="";$("#gmsg").hidden=true;showOv("gate")}
$("#gok").onclick=function(){if(parseInt($("#ga").value,10)===gateAns){gateOk=Date.now();hideAll();gateCb&&gateCb()}else $("#gmsg").hidden=false};
$("#ga").onkeydown=function(e){if(e.key==="Enter")$("#gok").click()};
$("#gno").onclick=function(){hideAll();showTab("learn")};

/* ---------- course helpers ---------- */
function flat(band){var r=[];COURSE[band].forEach(function(u,ui){u.items.forEach(function(it,ii){r.push({it:it,ui:ui,ii:ii})})});return r}
function xpOf(it){return it.p?40:20}
function isDone(it){return !!S.done[it.k]}
function doneCount(band){return flat(band).filter(function(f){return isDone(f.it)}).length}

/* ---------- tabs ---------- */
var CUR=null;
function renderHeader(){$("#xp").textContent=clean("⭐ "+S.xp+" XP · Lv "+(Math.floor(S.xp/50)+1))}
function showTab(t){
 if(t==="grown"&&!(Date.now()-gateOk<10*60*1000)){gate(function(){showTab("grown")});return}
 document.querySelectorAll(".panel").forEach(function(p){p.classList.toggle("on",p.id==="p-"+t)});
 document.querySelectorAll("#tabs button").forEach(function(b){b.classList.toggle("on",b.dataset.t===t)});
 if(t==="grown")renderGrown();window.scrollTo(0,0);
 if(window.Ads)Ads.banner(t==="grown")}
document.querySelectorAll("#tabs button").forEach(function(b){b.onclick=function(){showTab(b.dataset.t)}});

/* ---------- learn: course map ---------- */
function icon(it){return S.band==="a"?"🤖":it.type==="quiz"?"📝":it.p?"⭐":"💻"}
function renderLearn(){
 if(!S.band)return;var L=$("#learnList");L.innerHTML="";$("#learnDetail").hidden=true;L.hidden=false;
 if(SITE.announcement){L.appendChild(el("div","notice",SITE.announcement))}
 L.appendChild(el("h2",null,"Hi "+S.name+"!"));
 var items=flat(S.band),dn=doneCount(S.band),tot=items.length;
 L.appendChild(el("p","small",BANDS[S.band].n+" level · ages "+BANDS[S.band].ages+" · "+dn+" of "+tot+" done"));
 var bar=el("div","bar");var bi=el("i");bi.style.width=Math.round(dn/tot*100)+"%";bar.appendChild(bi);L.appendChild(bar);
 if(dn===tot){var c=el("div","cert");c.appendChild(el("div","small","CERTIFICATE OF COMPLETION"));c.appendChild(el("h2",null,S.name));
  c.appendChild(el("p",null,"completed all "+tot+" activities of the CodeSprouts "+BANDS[S.band].n+" course."));
  c.appendChild(el("p","small",new Date().toISOString().slice(0,10)));L.appendChild(c)}
 else{var nx=items.filter(function(f){return !isDone(f.it)})[0];
  var cb=el("button","btn big","Continue: "+nx.it.t);cb.style.margin="12px 0";cb.onclick=function(){openItem(nx)};L.appendChild(cb)}
 COURSE[S.band].forEach(function(u,ui){
  var ud=u.items.filter(isDone).length;
  var h=el("h3","unit",u.u);h.appendChild(el("span","small","  "+ud+"/"+u.items.length));L.appendChild(h);
  u.items.forEach(function(it,ii){var d=isDone(it);var b=el("button","lesson"+(d?" done":""));
   b.appendChild(el("span","n",d?"✓":(S.set.noEmoji?String(ii+1):icon(it))));
   var s=el("span");s.appendChild(el("b",null,it.t));
   s.appendChild(el("small",null,d?"Done":(it.type==="quiz"?"Quiz":it.p?"Project"+(S.set.hideXP?"":" · 40 XP"):S.band==="a"?"Mission":"Lesson")));b.appendChild(s);
   b.onclick=function(){openItem({it:it,ui:ui,ii:ii})};L.appendChild(b)})});
 if(!CALM()&&window.Ads)Ads.slot(L)}
function detail(){var d=$("#learnDetail");d.innerHTML="";d.hidden=false;$("#learnList").hidden=true;window.scrollTo(0,0);
 var back=el("button","btn alt","← Course map");back.onclick=function(){CUR=null;renderLearn()};d.appendChild(back);return d}
function openItem(f){if(S.band==="a")openMission(f);else if(f.it.type==="quiz")openQuiz(f);else openLesson(f)}
function nextOf(f){var a=flat(S.band);for(var i=0;i<a.length;i++)if(a[i].it.k===f.it.k)return a[i+1]||null;return null}
function plan(d,steps){if(!CALM())return;var p=el("div","plan");p.appendChild(el("b",null,"What happens next"));var ol=el("ol");steps.forEach(function(s){ol.appendChild(el("li",null,s))});p.appendChild(ol);d.appendChild(p)}
function softer(t){return CALM()?t.replace(/Oops! /g,"").replace(/Not quite yet/g,"Not correct yet").replace(/!/g,"."):t}
function finish(f,d,msg,say){
 var first=!S.done[f.it.k];if(first){S.done[f.it.k]=1;S.xp+=xpOf(f.it);save();renderHeader()}
 var xp=S.set.hideXP?"":(first?" +"+xpOf(f.it)+" XP":"");
 say(CALM()?"Correct."+(first?" This step is done.":" You did this one before."):(first?msg+xp:msg+" (already done)"),"ok");
 var nx=nextOf(f);if(d.querySelector(".nx"))return;
 var b=el("button","btn nx",nx?"Next: "+nx.it.t:"See my certificate");b.style.marginTop="8px";b.onclick=function(){nx?openItem(nx):(CUR=null,renderLearn())};d.appendChild(b)}

/* ---------- missions ---------- */
var ARR=["⬆️","➡️","⬇️","⬅️"];
var LAB={F:"⬆ Forward",L:"↶ Turn left",R:"↷ Turn right",E:"⏹ End",P2:"🔁 Repeat 2×",P3:"🔁 Repeat 3×",P4:"🔁 Repeat 4×",U:"🔁 Repeat until ⭐",I:"❓ If path blocked"};
function openMission(f){
 var m=f.it,d=detail(),prog=[],frame0={x:m.s.x,y:m.s.y,d:m.s.d,g:m.g},running=false,timer;
 CUR={title:m.t};
 d.appendChild(el("h2",null,m.t));d.appendChild(el("p",null,m.x));
 plan(d,["Tap the command buttons to build a program.","Press Run.","Watch the robot, then read the message."]);
 var info=el("p","small");d.appendChild(info);
 var board=el("div","board");d.appendChild(board);
 var tray=el("div","tray");d.appendChild(tray);
 var cm=el("div","cmds row");d.appendChild(cm);
 var msg=el("div","msg","Build your program, then press Run.");
 function wallAt(x,y){return (m.w||[]).some(function(w){return w.x===x&&w.y===y})}
 function draw(fr){board.innerHTML="";for(var y=0;y<5;y++)for(var x=0;x<5;x++){var c=el("div","cell");
  if(fr.x===x&&fr.y===y){c.appendChild(el("span","bot","🤖"));var a=el("span",null,ARR[fr.d]);a.style.fontSize="14px";c.appendChild(a)}
  else if(wallAt(x,y))c.textContent="🧱";
  else if(fr.g.some(function(s){return s.x===x&&s.y===y}))c.textContent="⭐";board.appendChild(c)}
  info.textContent=clean("⭐ left: "+fr.g.length+(m.max?" · blocks: "+prog.length+"/"+m.max:""))}
 function drawTray(){tray.innerHTML="";if(!prog.length)tray.appendChild(el("span","small","Your commands show up here. Tap one to remove it."));
  prog.forEach(function(t,k){var c=el("button","chip"+(t[0]==="P"||t==="U"||t==="I"?" rep":t==="E"?" end":""),LAB[t]);c.onclick=function(){if(!running){prog.splice(k,1);drawTray();draw(frame0)}};tray.appendChild(c)})}
 function say(t,c){msg.textContent=clean(softer(t));msg.className="msg"+(c?" "+c:"")}
 function reset(){clearTimeout(timer);running=false;draw(frame0)}
 m.c.forEach(function(t){var b=el("button",null,LAB[t]);b.onclick=function(){if(!running&&prog.length<40){prog.push(t);drawTray();draw(frame0)}};cm.appendChild(b)});
 var ctl=el("div","row");ctl.style.marginTop="10px";
 var run=el("button","btn big","▶ Run"),clr=el("button","btn alt","Clear"),rs=el("button","btn alt","Reset robot"),hn=el("button","btn alt","Hint");
 [run,clr,rs,hn].forEach(function(b){ctl.appendChild(b)});d.appendChild(ctl);d.appendChild(msg);
 clr.onclick=function(){if(!running){prog=[];drawTray();reset();say("Cleared. Build a new program.")}};
 rs.onclick=function(){reset();say("Robot is back at the start.")};
 hn.onclick=function(){say("Hint: "+m.hint)};
 run.onclick=function(){if(running)return;reset();
  if(!prog.length){say("Add some commands first.","no");return}
  if(m.max&&prog.length>m.max){say("Too many blocks. You can use at most "+m.max+". Try a Repeat block.","no");return}
  var r=simulate(m,prog),k=0;running=true;say("Running...");
  function end(){running=false;
    if(r.err==="edge")say("Oops! The robot bumped the edge. Press Reset and try again.","no");
    else if(r.err==="wall")say("Oops! The robot bumped a wall. Press Reset and try again.","no");
    else if(r.err==="long")say("That program ran too long. Check your Repeat blocks.","no");
    else if(r.win)finish(f,d,"Mission complete!",say);
    else say(r.left+" star(s) still not collected. Press Reset and check your commands.","no")}
  if(S.set.instant){draw(r.frames[r.frames.length-1]);end();return}
  (function tick(){if(k>=r.frames.length){end();return}draw(r.frames[k++]);timer=setTimeout(tick,380)})()};
 reset();drawTray()}

/* ---------- code lessons (run in a Worker made from a blob, so a never-ending loop can be stopped) ---------- */
function runCode(code,test,cb){
 var logs=[],fin=false,w,url,t,testRes=null;
 function end(r){if(fin)return;fin=true;clearTimeout(t);try{w.terminate()}catch(e){}try{URL.revokeObjectURL(url)}catch(e){}r.logs=logs;r.test=testRes;cb(r)}
 try{url=URL.createObjectURL(new Blob([buildWorkerSrc(code,test)],{type:"text/javascript"}));w=new Worker(url)}catch(e){cb({logs:[],error:"The code runner isn't available here.",sys:1});return}
 w.onmessage=function(e){var m=e.data;if(m.t==="log"){if(logs.length<200)logs.push(m.v)}else if(m.t==="test")testRes=m;else if(m.t==="done")end({})};
 w.onerror=function(e){e.preventDefault();end({error:String(e.message||"Error").replace(/^Uncaught\s*/,""),line:e.lineno>1?e.lineno-1:0})};
 t=setTimeout(function(){end({timeout:1})},2500)}
function explain(err){
 if(/not defined/.test(err))return "The computer doesn't know a word you used. Check spelling and capital letters, and that you made it with let first.";
 if(/Unexpected|missing|Invalid or unexpected/.test(err))return "Something is missing or extra. Count your ( ), { } and quote marks.";
 if(/constant/.test(err))return "const can't change. Use let instead.";
 if(/not a function/.test(err))return "You used something like a function but it isn't one. Check the spelling.";
 if(/undefined|null/.test(err))return "You tried to look inside something empty. Check the name and that it has a value.";
 return "Something went wrong. Read the message, then check the line number."}
function openLesson(f){
 var l=f.it,d=detail();
 d.appendChild(el("h2",null,(l.p?"⭐ ":"")+l.t));
 String(l.x).split("\n").forEach(function(p){d.appendChild(el("p",null,p))});
 var task=el("div","task");task.appendChild(el("b",null,"Your task: "));task.appendChild(document.createTextNode(clean(l.task)));d.appendChild(task);
 plan(d,["Read the task.","Type your code in the black box.","Press Run.","Read the message under the box."]);
 var ta=el("textarea","code");ta.value=l.code;ta.spellcheck=false;ta.setAttribute("aria-label","Code editor");ta.setAttribute("autocapitalize","off");ta.setAttribute("autocorrect","off");d.appendChild(ta);
 ta.onkeydown=function(e){if(e.key==="Tab"){e.preventDefault();var s=ta.selectionStart;ta.value=ta.value.slice(0,s)+"  "+ta.value.slice(ta.selectionEnd);ta.selectionStart=ta.selectionEnd=s+2}};
 CUR={title:l.t};
 var ctl=el("div","row");ctl.style.marginTop="10px";
 var run=el("button","btn big","▶ Run"),rs=el("button","btn alt","Start over"),hn=el("button","btn alt","Hint"),fx=el("button","btn alt","Fix-it library");
 [run,rs,hn,fx].forEach(function(b){ctl.appendChild(b)});d.appendChild(ctl);
 var out=el("pre","out");out.setAttribute("aria-live","polite");d.appendChild(out);var msg=el("div","msg","Press Run to see what happens.");d.appendChild(msg);
 function say(t,c){msg.textContent=clean(softer(t));msg.className="msg"+(c?" "+c:"")}
 rs.onclick=function(){ta.value=l.code;out.textContent="";say("Fresh start.")};
 hn.onclick=function(){say("Hint: "+l.hint)};
 fx.onclick=function(){showTab("fix")};
 run.onclick=function(){run.disabled=true;say("Running...");
  runCode(ta.value,l.test||"",function(r){run.disabled=false;var txt=r.logs.join("\n");
   if(r.timeout){out.textContent=txt;say("Your code ran too long. Does a loop never end? Check that the counter changes.","no");return}
   if(r.error){out.textContent=txt+(txt?"\n":"")+"Error: "+r.error+(r.line?" (line "+r.line+")":"");say(r.sys?r.error:explain(r.error),"no");return}
   out.textContent=txt||(l.test?"(this lesson is checked by testing your function)":"(nothing was printed)");
   if(passes(l,r.logs,ta.value,r.test))finish(f,d,"Correct!",say);
   else say(r.test&&r.test.err?"Not yet: "+explain(r.test.err):"Not quite yet. Check the task again, or press Hint.","no")})}}

/* ---------- quizzes ---------- */
function shuffled(n){var a=[];for(var i=0;i<n;i++)a.push(i);for(var j=n-1;j>0;j--){var k=Math.floor(Math.random()*(j+1)),t=a[j];a[j]=a[k];a[k]=t}return a}
function openQuiz(f){
 var qz=f.it,d=detail(),pick=[];CUR={title:qz.t};
 d.appendChild(el("h2",null,qz.t));d.appendChild(el("p","small","Pick one answer for each question."));
 plan(d,["Read each question.","Tap one answer for each.","Press Check answers."]);
 var boxes=[];
 qz.qs.forEach(function(q,qi){var c=el("div","card");c.appendChild(el("b",null,(qi+1)+". "+q.q));var opts=el("div");opts.style.marginTop="8px";
  shuffled(q.o.length).forEach(function(oi){var b=el("button","pick",q.o[oi]);b.onclick=function(){pick[qi]=oi;opts.querySelectorAll(".pick").forEach(function(x){x.classList.remove("sel","bad")});b.classList.add("sel")};opts.appendChild(b)});
  c.appendChild(opts);boxes.push(opts);d.appendChild(c)});
 var chkb=el("button","btn big","Check answers");d.appendChild(chkb);var msg=el("div","msg","");msg.hidden=true;d.appendChild(msg);
 function say(t,c){msg.hidden=false;msg.textContent=clean(softer(t));msg.className="msg"+(c?" "+c:"")}
 chkb.onclick=function(){var wrong=0,unans=0;
  qz.qs.forEach(function(q,qi){if(pick[qi]==null){unans++;return}if(pick[qi]!==q.a){wrong++;boxes[qi].querySelectorAll(".pick.sel").forEach(function(x){x.classList.add("bad")})}});
  if(unans){say("Answer every question first.","no");return}
  if(wrong)say(wrong+" answer"+(wrong>1?"s are":" is")+" not right yet. Change the marked ones and try again.","no");
  else finish(f,d,"Perfect!",say)}}

/* ---------- fix-it ---------- */
var FIX=[
 {q:"ReferenceError: something is not defined",a:"The computer doesn't know that word. Check spelling and capital letters (Name and name are different). Also make sure you created it first with let.",k:"not defined reference error spelling variable"},
 {q:"SyntaxError: unexpected token or missing )",a:"Something is missing or extra. Count your brackets ( ), curly braces { } and quotes. Every opening one needs a closing one.",k:"syntax unexpected token missing bracket quote"},
 {q:"Nothing shows in the output",a:"Your code must use console.log(...) to show things. Also check you pressed Run. In function lessons nothing prints: the checker tests your function instead.",k:"nothing no output print blank empty"},
 {q:"My code runs but the answer is wrong",a:"Read your code line by line and say what each line does out loud. Add a console.log in the middle to see what a variable holds. Change one thing at a time.",k:"wrong answer bug logic"},
 {q:"It says my code ran too long",a:"A loop may never end. Check that the counter changes (like i++) and that the stop condition can become false.",k:"infinite loop freeze stuck long timeout"},
 {q:"TypeError: is not a function",a:"You are using something like a function but it isn't one. Check the spelling, and that you wrote the function name followed by ( ).",k:"typeerror not a function"},
 {q:"Assignment to constant variable",a:"const can never change. Use let if the value needs to change later.",k:"const constant assignment let"},
 {q:"Cannot read properties of undefined",a:"You looked inside something that is empty. Check the name is spelled right, and that the array or object really has that item.",k:"undefined cannot read properties"},
 {q:"Not quite yet, but no error",a:"Your code runs but the answer doesn't match. Read the task again slowly. Check exact words, capital letters and spaces in what you print.",k:"not quite wrong checker task spaces capital"},
 {q:"Function lesson says not yet",a:"Make sure the function has the exact name from the task and that it uses return (not console.log).",k:"function return name test"},
 {q:"Robot bumped into something",a:"The robot tried to walk off the grid or into a wall. Left and right are from the robot's point of view. Press Reset and count the squares.",k:"robot bump edge wall grid mission"},
 {q:"Too many blocks",a:"Some missions limit your blocks. Use Repeat to do the same thing many times with fewer blocks.",k:"blocks limit repeat loop mission"},
 {q:"My progress disappeared",a:"With an account, progress is saved online and follows you to any device. Without an account it is saved only in this browser on this device.",k:"progress lost saved reset xp"},
 {q:"I'm stuck and nothing helps",a:"Take a break. You can stop any time and your work is saved. Explain the problem out loud to a toy or family member. Then try the Hint, then ask a grown-up.",k:"stuck help frustrated hard break"}
];
function renderFix(){var q=$("#fixq").value.trim().toLowerCase(),box=$("#fixList");box.innerHTML="";
 var list=FIX.filter(function(f){return !q||(f.q+" "+f.k+" "+f.a).toLowerCase().indexOf(q)>-1});
 if(!list.length)box.appendChild(el("p","small","No match. Try another word or ask a grown-up."));
 list.forEach(function(f){var c=el("div","card");c.appendChild(el("h3",null,f.q));c.appendChild(el("p",null,f.a));box.appendChild(c)})}
$("#fixq").oninput=renderFix;

/* ---------- grown-ups ---------- */
function renderGrown(){var g=$("#grown");g.innerHTML="";if(!S.band){g.appendChild(el("p","small","Pick a level first."));return}
 var c1=el("div","card");c1.appendChild(el("h3",null,S.name+" · "+BANDS[S.band].n+" (ages "+BANDS[S.band].ages+")"+(CALM()?" · Calm mode":"")));
 var tot=flat(S.band).length,dn=doneCount(S.band);
 c1.appendChild(el("p",null,dn+" of "+tot+" activities done · "+S.xp+" XP"));
 var bar=el("div","bar");var i=el("i");i.style.width=Math.round(dn/tot*100)+"%";bar.appendChild(i);c1.appendChild(bar);
 var row=el("div","row");row.style.marginTop="12px";
 var ed=el("button","btn alt","Change name, level or calm mode");ed.onclick=function(){openForm({name:S.name,band:S.band,mode:S.mode})};row.appendChild(ed);
 var cs=el("button","btn alt","Comfort settings");cs.onclick=function(){$("#cbtn").click()};row.appendChild(cs);
 if(CTX.uid){var sw=el("button","btn alt","Switch learner");sw.onclick=function(){syncNow();showKids()};row.appendChild(sw)}
 c1.appendChild(row);g.appendChild(c1);
 var ac=el("div","card");ac.appendChild(el("h3",null,"Account"));
 ac.appendChild(el("p","small",CTX.uid?"Signed in as "+CTX.email+". Progress is saved online and follows the learner to any device.":"Using without an account. Progress is saved on this device only. Create an account to keep it safe and use it on other devices."));
 var ar=el("div","row");
 if(CTX.uid){var so=el("button","btn alt","Sign out");so.onclick=signOutNow;ar.appendChild(so)}
 else if(Cloud){var cr=el("button","btn alt","Create an account");cr.onclick=function(){CTX.guest=false;showAuth();setAuthMode("up")};ar.appendChild(cr)}
 ac.appendChild(ar);g.appendChild(ac);
 var cm=el("div","card");cm.appendChild(el("h3",null,"Course map: "+BANDS[S.band].n));
 COURSE[S.band].forEach(function(u){var p=el("p","small",u.u+": "+u.items.map(function(x){return x.t}).join(", "));p.style.margin="0 0 8px";cm.appendChild(p)});g.appendChild(cm);
 var c3=el("div","card");c3.appendChild(el("h3",null,"Safety and privacy"));
 ["Only a nickname is asked for. No photos, school or address.","With an account, a learner's nickname, level and progress are stored online so they follow the learner. Nothing else is collected about the child. Ads on this site are set to child-friendly (non-personalised) mode and are never shown inside lessons, missions or quizzes, or in Calm mode.","This course teaches JavaScript from the beginning. It is not a medical or therapy programme."].forEach(function(t){var p=el("p","small",t);p.style.margin="0 0 8px";c3.appendChild(p)});
 var pl=el("a",null,"Privacy notice");pl.href="privacy.html";c3.appendChild(pl);g.appendChild(c3);
 var rs=el("button","btn alt","Reset this learner's progress");
 rs.onclick=function(){if(rs.dataset.s){S.xp=0;S.done={};save();syncNowReset();renderAll();renderGrown()}else{rs.dataset.s=1;rs.textContent="Tap again to erase this learner's progress"}};g.appendChild(rs);
 if(window.Ads)Ads.slot(g)}
function syncNowReset(){if(Cloud&&CTX.uid&&CTX.kid){Cloud.saveKid(CTX.uid,CTX.kid,{xp:0,done:{}}).catch(function(){})}}

function renderAll(){renderHeader();if(S.band)renderLearn();renderFix()}

/* ---------- boot ---------- */
async function boot(){
 applySettings();renderFix();
 var fb=CFG.firebase||{};
 if(fb.apiKey&&fb.projectId&&window.FirebaseCloud&&!window.CS_NOFIREBASE){
  try{Cloud=window.FirebaseCloud;Cloud.init(fb)}catch(e){Cloud=null}}
 if(window.CS_MOCKCLOUD){Cloud=window.CS_MOCKCLOUD}
 if(Cloud){
  try{SITE=await Cloud.siteConfig()||{}}catch(e){SITE={}}
  if(window.Ads)Ads.init(SITE);
  Cloud.onAuth(onAuth)}
 else showAuth()}
boot();
