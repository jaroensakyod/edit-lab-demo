'use strict';
const $=id=>document.getElementById(id), clip=$('clip'),ab=$('ab'),chooser=document.querySelectorAll('[data-key]');
const info={
 surf:['โต้คลื่น','ดูจังหวะตามคนโต้คลื่นและภาพช้าช่วงท้าย','เทียบ 3 จอพร้อมแทร็ก','ซ้ายเป็นภาพตัวอย่างกระโดดร่ม กลางเป็นภาพโต้คลื่นช่วงที่เลือก ขวาเป็นฉบับ AI ตัด เสียงมาจากฉบับหลังตัด'],
 cat:['มุกลูกแมว','ฟังเสียงจริง แล้วดูจังหวะที่คำเฉลยขึ้นจอ','เทียบก่อน–หลังพร้อมแทร็ก','ซ้ายเป็นคลิปเดิม ขวาเป็นฉบับตัดแนวตั้งที่เพิ่มคำไทยและเอฟเฟกต์ ด้านล่างคือแทร็กการตัดต่อ']
};
let key='surf', last=0;
function play(v,at){
 if(at!==undefined){try{v.currentTime=at}catch{}}
 v.play().catch(()=>{v.controls=true});
}
function select(k){
 if(!Object.hasOwn(info,k))return;
 key=k;clip.pause();clip.poster=key+'.jpg';clip.src=key+'.mp4';clip.load();clip.controls=false;
 $('go').hidden=false;$('caption').textContent=info[key][1];$('alternative').href=clip.src;$('alternative').hidden=true;
 clip.setAttribute('aria-label','ตัวอย่าง'+info[key][0]+'หลังตัด');
 chooser.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===key)));
}
chooser.forEach(b=>b.onclick=()=>{if(key!==b.dataset.key)select(b.dataset.key);history.replaceState(null,'','#'+key);play(clip)});
$('go').onclick=$('watch').onclick=()=>play(clip);
clip.onplay=()=>{$('go').hidden=true;clip.controls=true};
clip.onended=()=>{$('go').hidden=false};
clip.onerror=()=>{$('alternative').hidden=false};
$('match').onclick=()=>{
 last=clip.ended?0:clip.currentTime;clip.pause();$('comparetitle').textContent=info[key][2];
 $('abnote').textContent=info[key][3];ab.poster=key+'-compare.jpg';ab.src=key+'-compare.mp4';$('opencompare').href=ab.src;
 $('match').setAttribute('aria-pressed','true');$('watch').setAttribute('aria-pressed','false');$('compare').showModal();play(ab,last);
};
$('compare').onclose=()=>{
 ab.pause();$('match').setAttribute('aria-pressed','false');$('watch').setAttribute('aria-pressed','true');
 if(ab.readyState>0){clip.currentTime=ab.ended?0:ab.currentTime;$('go').hidden=false}
};
document.querySelectorAll('.book').forEach(b=>b.onclick=()=>{clip.pause();$('notice').textContent='';$('booking').showModal()});
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
$('copybutton').onclick=async()=>{
 const area=document.querySelector('textarea');
 try{await navigator.clipboard.writeText(area.value);$('notice').textContent='คัดลอกแล้ว กลับไปวางในแชทได้เลย'}
 catch{area.focus();area.select();$('notice').textContent='เลือกข้อความไว้ให้แล้ว กดคัดลอกแล้วนำไปวางในแชท'}
};
select(location.hash==='#cat'?'cat':'surf');
window.addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(Object.hasOwn(info,id))select(id)});
