var subs=[
["কুরআন মাজিদ ও তাজভিদ",100],["আরবি ১ম পত্র",100],["আরবি ২য় পত্র",100],["আকাইদ ও ফিকহ",100],
["বাংলা ১ম পত্র",100],["বাংলা ২য় পত্র",50],["ইংরেজি ১ম পত্র",100],["ইংরেজি ২য় পত্র",50],
["বাংলাদেশ ও বিশ্বপরিচয়",100],["গণিত",100],["বিজ্ঞান",100],["তথ্য ও যোগাযোগ প্রযুক্তি",50]];
var hues=[162,200,265,320,25,45];
var bn="০১২৩৪৫৬৭৮৯";
function n2b(x){return String(x)}
function b2n(s){return s.replace(/[০-৯]/g,function(d){return bn.indexOf(d)}).replace(/[^0-9.]/g,"")}
var vals=subs.map(function(){return null});
var bads=subs.map(function(){return false});
function clr(i){bads[i]=false;document.getElementById("e"+i).closest(".card").classList.remove("bad")}
var list=document.getElementById("list");
subs.forEach(function(s,i){
var d=document.createElement("div");d.className="card";d.style.setProperty("--c","hsl("+hues[i%6]+",85%,60%)");
d.innerHTML='<div class="r1"><div class="nm">'+s[0]+'<span class="chip">/ '+n2b(s[1])+'</span></div><div class="num"><button class="pm" data-i="'+i+'" data-d="-1">−</button><input class="in" id="v'+i+'" inputmode="decimal" placeholder="—" autocomplete="off"><button class="pm" data-i="'+i+'" data-d="1">+</button></div></div>'+
'<div class="sl"><input type="range" min="0" max="'+s[1]+'" value="0" id="r'+i+'"><span class="pp" id="p'+i+'"></span></div><div class="err" id="e'+i+'"></div>';
list.appendChild(d);
document.getElementById("r"+i).addEventListener("input",function(e){set(i,+e.target.value,true)});
document.getElementById("v"+i).addEventListener("input",function(e){
var t=e.target.value.trim(),raw=b2n(t),card=e.target.closest(".card");
function bad(m){bads[i]=true;vals[i]=null;card.classList.remove("bad");void card.offsetWidth;card.classList.add("bad");document.getElementById("e"+i).textContent="⚠ "+m;document.getElementById("p"+i).textContent="";prog()}
if(t===""){clr(i);vals[i]=null;document.getElementById("p"+i).textContent="";prog();return}
if(!/^[0-9০-৯]+(\.[0-9০-৯]*)?$/.test(t)){bad("শুধু সংখ্যা লিখো (অক্ষর বা মাইনাস চলবে না)");return}
var v=parseFloat(raw);if(isNaN(v)){bad("সঠিক সংখ্যা লিখো");return}
if(v>s[1]){bad("ভুল নম্বর! এই বিষয়ে সর্বোচ্চ "+n2b(s[1])+" দেওয়া যায়, তুমি "+n2b(v)+" দিয়েছো");return}
clr(i);set(i,v,false)});
document.getElementById("v"+i).addEventListener("blur",function(){
if(bads[i]){set(i,0,true);var h=document.getElementById("hint");h.style.color="#e5484d";h.textContent="⚠ "+s[0]+" এর ভুল নম্বর মুছে ০ করে দেওয়া হয়েছে";return}
if(vals[i]!==null)document.getElementById("v"+i).value=n2b(vals[i])})});
list.addEventListener("click",function(e){var b=e.target.closest(".pm");if(!b)return;
var i=+b.dataset.i,cur=vals[i]===null?0:vals[i];set(i,Math.max(0,Math.min(subs[i][1],cur+(+b.dataset.d))),true)});
function set(i,v,writeBox){clr(i);vals[i]=v;if(writeBox)document.getElementById("v"+i).value=n2b(v);
document.getElementById("r"+i).value=v;
document.getElementById("p"+i).textContent=n2b(Math.round(v/subs[i][1]*100))+"%";prog()}
function prog(){var n=0,t=0,f=0;vals.forEach(function(v,i){if(v!==null){n++;t+=v}f+=subs[i][1]});
document.getElementById("pc").textContent=n2b(n)+"/"+n2b(subs.length);
document.getElementById("pb").style.width=(n/subs.length*100)+"%";
document.getElementById("pt").textContent=n2b(n?(t/f*100).toFixed(0):0)+"%";
var nb=bads.filter(Boolean).length;
document.getElementById("go").classList.toggle("off",n<subs.length||nb>0);
document.getElementById("hint").style.color=nb?"#e5484d":"";
document.getElementById("hint").textContent=nb?("⚠ "+n2b(nb)+"টি ঘরে ভুল নম্বর আছে, লাল ঘরগুলো ঠিক করো"):n<subs.length?("আরও "+n2b(subs.length-n)+"টি বিষয় বাকি"):"সব রেডি, এবার রেজাল্ট দেখো"}
prog();
function gp(p){return p>=80?5:p>=70?4:p>=60?3.5:p>=50?3:p>=40?2:p>=33?1:0}
function lt(g){return g>=5?"A+":g>=4?"A":g>=3.5?"A-":g>=3?"B":g>=2?"C":g>=1?"D":"F"}
document.getElementById("go").onclick=function(){
var bi=bads.indexOf(true);
if(bi>-1){document.getElementById("e"+bi).closest(".card").scrollIntoView({behavior:"smooth",block:"center"});return}
if(vals.some(function(x){return x===null})){document.getElementById("hint").textContent="আগে সবগুলো বিষয়ের নম্বর দাও";return}
var tot=0,full=0,pts=0,fail=0;
subs.forEach(function(s,i){tot+=vals[i];full+=s[1];var g=gp(vals[i]/s[1]*100);pts+=g;if(g===0)fail++});
var pc=tot/full*100,gpa=fail?0:pts/subs.length,L=lt(gpa);
var vb,sb;
if(fail){vb="Comeback loading…";sb="এবার হয়নি, পরেরবার পুষিয়ে নাও"}
else if(gpa>=5){vb="Absolute legend";sb="পুরো ফুল ফর্মে আছো"}
else if(gpa>=4){vb="Main character energy";sb="দারুণ রেজাল্ট"}
else if(gpa>=3){vb="Solid, keep going";sb="ভালোই করেছো, আরেকটু পুশ দিলেই টপ"}
else{vb="Room to level up";sb="একটু বেশি ফোকাস করলেই বদলে যাবে"}
var C=2*Math.PI*74;
document.getElementById("sh").innerHTML='<div class="grab"></div>'+
'<div class="ring"><svg width="170" height="170" viewBox="0 0 170 170"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c4dff"/><stop offset="1" stop-color="#ff3d9a"/></linearGradient></defs>'+
'<circle cx="85" cy="85" r="74" fill="none" stroke="var(--trk)" stroke-width="12"/>'+
'<circle id="arc" cx="85" cy="85" r="74" fill="none" stroke="url(#lg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'"/></svg>'+
'<div class="t"><b>'+n2b(pc.toFixed(1))+'%</b><span>মোট শতকরা</span></div></div>'+
'<div class="vibe">'+vb+'</div><div class="vs">'+sb+'</div>'+
'<span class="st '+(fail?'no':'ok')+'">'+(fail?'ফেল · '+n2b(fail)+' বিষয়ে F':'উত্তীর্ণ')+'</span>'+
'<div class="g"><div class="k"><small>মোট নম্বর</small><strong>'+n2b(+tot.toFixed(2))+'/'+n2b(full)+'</strong></div><div class="k"><small>গ্রেড</small><strong>'+L+'</strong></div><div class="k"><small>জিপিএ</small><strong>'+n2b(gpa.toFixed(2))+'</strong></div></div>'+
'<div class="row2"><button id="cl">বন্ধ করো</button><button class="p" id="again">আবার শুরু</button></div>';
document.getElementById("ov").classList.add("on");
setTimeout(function(){document.getElementById("arc").style.strokeDashoffset=C*(1-pc/100)},80);
document.getElementById("cl").onclick=function(){document.getElementById("ov").classList.remove("on")};
document.getElementById("again").onclick=function(){vals=subs.map(function(){return null});
subs.forEach(function(s,i){clr(i);document.getElementById("v"+i).value="";document.getElementById("r"+i).value=0;document.getElementById("p"+i).textContent=""});
prog();document.getElementById("ov").classList.remove("on");window.scrollTo({top:0,behavior:"smooth"})}};
