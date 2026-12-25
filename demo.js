'use strict';
const $=id=>document.getElementById(id), clip=$('clip'), chooser=[...document.querySelectorAll('[data-key]')];
const info={
 comedy:['ลุงเอขายเบอร์เกอร์',10.5,'จังหวะพลิกมุก','เก็บคำถามเรื่องราคา เปิดให้เห็นคนถามและคนตอบพร้อมกัน แล้วค่อยขึ้นตัวเลข 5,000 บาทในคำตอบสมมติ'],
 podcast:['สัมภาษณ์นักวิจัย',12.56,'บทพูดต้องจบความ','เลือกช่วงที่นักวิจัยอธิบายลักษณะภูเขา Ahuna Mons ปรับกรอบตามใบหน้าและขึ้นคำอังกฤษตามเสียงจริง'],
 sell:['สาธิตสกินแคร์',15,'ภาพสาธิตสินค้า','สลับภาพจากไฟล์ดิบ 5 มุมให้เห็นเนื้อครีมกับวิธีใช้ เติมดนตรีและเสียงเอฟเฟกต์ให้ฟุตเทจที่ไม่มีเสียง'],
 sport:['ฟุตบอลเต็มเกม',18.5,'ตามคนและบอล','คัด 24 วินาทีจากฟุตบอลเต็มเกมกว่า 85 นาที ดูการเปลี่ยนกรอบตามจังหวะเล่นและฟังเสียงคนดูในสนาม'],
 edm:['เวทีดีเจกลางแจ้ง',15.73,'ตัดรับจังหวะเพลง','เลือกจากฟุตเทจ 7 มุม แบ่งภาพสามช่องช่วงดรอป และใช้เพลงจากคลังเสียงแทนเสียงสด'],
 surf:['โต้คลื่น',5,'ตัวอย่างจากคลาส','เทียบ 3 จอ ภาพตัวอย่างกระโดดร่มทางซ้าย ภาพก่อนแต่งตรงกลาง และผลงาน AI ทางขวา'],
 cat:['มุกลูกแมว',7.33,'ตัวอย่างจากคลาส','ฟังเสียงหัวเราะจริง ดูการซูมและเปลี่ยนคำที่ช่วยพาคนดูไปถึงจังหวะตกใจ']
};
const keys=Object.keys(info);
let key='comedy',compare=true,version=0,copyTimer;
function start(at){
 if(Number.isFinite(at))clip.currentTime=at;
 clip.controls=true;
 clip.play().catch(e=>{if(e.name!=='AbortError')$('go').hidden=false});
}
function urlHash(){return '#'+key+(compare?'-compare':'')}
function load(k,ab,run=false,at=0){
 if(!Object.hasOwn(info,k))k='comedy';
 key=k;compare=ab;const [title,peak,label,note]=info[key],num=keys.indexOf(key)+1;
 const file=key+(compare?'-compare':'');
 const id=++version;
 clip.pause();clip.controls=false;clip.poster=file+'.jpg';clip.src=file+'.mp4';clip.load();
 $('media').className=compare?(num<=5?'square':'wideview'):'phoneview';
 $('go').hidden=false;
 $('copied').textContent='';$('sharebox').hidden=true;
 $('activeTitle').textContent=title;$('number').textContent=String(num).padStart(2,'0')+' / 07';
 $('caplabel').textContent=label;$('caption').textContent=note;$('flash').hidden=key!=='edm';
 $('direct').href=file+'.mp4';
 $('jump').textContent='จุดพีก 0:'+String(Math.floor(peak)).padStart(2,'0');
 clip.setAttribute('aria-label',title+(compare?' เทียบก่อนและหลังพร้อมแทร็ก':' หลังตัด'));
 $('match').setAttribute('aria-pressed',String(compare));$('watch').setAttribute('aria-pressed',String(!compare));
 chooser.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===key)));
 if(run){start(at)}
 else if(at){clip.preload='metadata';clip.addEventListener('loadedmetadata',()=>{if(id===version)clip.currentTime=at},{once:true})}
}
function select(k,ab,fromList=false){
 const isSame=key===k;const at=isSame&&!clip.ended?clip.currentTime:0;
 if(!isSame||compare!==ab){load(k,ab,!(k==='edm'&&!isSame),at)}
 else start(at);
 history.replaceState(null,'',urlHash());
 if(fromList){const r=$('screen').getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)$('screen').scrollIntoView({block:'start'})}
}
chooser.forEach(b=>b.onclick=()=>select(b.dataset.key,compare,true));
$('watch').onclick=()=>select(key,false);
$('match').onclick=()=>select(key,true);
$('go').onclick=()=>start();
$('jump').onclick=()=>start(Math.max(0,info[key][1]-.5));
clip.onplay=()=>{$('go').hidden=true;clip.controls=true};
clip.onended=()=>{$('go').hidden=false};
clip.onerror=()=>{$('copied').textContent='หากเล่นไม่ได้ ให้กดเปิดไฟล์วิดีโอด้านบน'};
function fromUrl(){
 const hash=location.hash.slice(1);
 if(!hash)return load('comedy',true);
 const ab=hash.endsWith('-compare');
 const k=hash.replace(/-compare$/,'').replace(/^burger$/,'comedy');
 if(Object.hasOwn(info,k))load(k,ab);else if(!clip.getAttribute('data-ready'))load('comedy',true);
}
$('link').onclick=async()=>{
 const u=location.origin+location.pathname+urlHash();
 try{await navigator.clipboard.writeText(u);$('copied').textContent='คัดลอกลิงก์คลิปนี้แล้ว';clearTimeout(copyTimer);copyTimer=setTimeout(()=>$('copied').textContent='',3000)}
 catch{$('sharebox').value=u;$('sharebox').hidden=false;$('sharebox').select()}
};

document.querySelectorAll('.book').forEach(b=>b.onclick=()=>{clip.pause();$('notice').textContent='';$('booking').showModal()});
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
$('copybutton').onclick=async()=>{
 const area=document.querySelector('textarea');
 try{await navigator.clipboard.writeText(area.value);$('notice').textContent='คัดลอกแล้ว กลับไปวางในแชทได้เลย'}
 catch{area.focus();area.select();$('notice').textContent='เลือกข้อความไว้ให้แล้ว กดคัดลอกแล้วนำไปวางในแชท'}
};
fromUrl();clip.dataset.ready='1';window.addEventListener('hashchange',fromUrl);
