/* shared engine: robot simulator, worker script builder, answer checker */
var DX=[0,1,0,-1],DY=[-1,0,1,0];
function parseProg(p){var i=0;function blk(inner){var r=[];while(i<p.length){var t=p[i++];if(t==="E"){if(inner)return r;continue}
 if(t==="F"||t==="L"||t==="R")r.push({t:t});else{var n={t:t[0],n:t.length>1?+t[1]:0};n.b=blk(true);r.push(n)}}return r}return blk(false)}
function simulate(m,prog){
 var tree=parseProg(prog),p={x:m.s.x,y:m.s.y,d:m.s.d},stars=m.g.map(function(s){return{x:s.x,y:s.y}}),fr=[],err="",n=0;
 function wall(x,y){return (m.w||[]).some(function(w){return w.x===x&&w.y===y})}
 function oob(x,y){return x<0||y<0||x>4||y>4}
 function blocked(){var x=p.x+DX[p.d],y=p.y+DY[p.d];return oob(x,y)||wall(x,y)}
 function snap(){fr.push({x:p.x,y:p.y,d:p.d,g:stars})}
 function run(list){for(var i=0;i<list.length;i++){if(err)return;if(n>300){err="long";return}var t=list[i];
  if(t.t==="L"){p.d=(p.d+3)%4;n++;snap()}
  else if(t.t==="R"){p.d=(p.d+1)%4;n++;snap()}
  else if(t.t==="F"){var x=p.x+DX[p.d],y=p.y+DY[p.d];if(oob(x,y)){err="edge";return}if(wall(x,y)){err="wall";return}
   p.x=x;p.y=y;n++;stars=stars.filter(function(s){return !(s.x===x&&s.y===y)});snap()}
  else if(t.t==="P"){for(var k=0;k<t.n;k++){run(t.b);if(err)return}}
  else if(t.t==="U"){var g=0;while(stars.length&&g++<60&&!err){run(t.b);if(!t.b.length)break}}
  else if(t.t==="I"){if(blocked())run(t.b)}}}
 snap();run(tree);
 return{frames:fr,err:err,win:!err&&stars.length===0,left:stars.length}}
function buildWorkerSrc(code,test){
 var pre="var __s=self;console.log=function(){__s.postMessage({t:'log',v:Array.prototype.map.call(arguments,function(x){try{return typeof x==='object'?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(' ')})};\n";
 var post="\n;"+(test?"try{__s.postMessage({t:'test',ok:!!("+test+")})}catch(e){__s.postMessage({t:'test',ok:false,err:String(e.message)})}":"")+"\n__s.postMessage({t:'done'});";
 return pre+code+post}
function passes(l,L,c,T){
 if(l.out&&L.join("\n")!==l.out.join("\n"))return false;
 if(l.re&&!new RegExp(l.re).test(c))return false;
 if(l.ck&&!l.ck(L,c))return false;
 if(l.test&&!(T&&T.ok))return false;
 return true}
