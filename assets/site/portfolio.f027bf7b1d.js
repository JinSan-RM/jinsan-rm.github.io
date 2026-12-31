(function developerPortfolio(){
"use strict";
const q=(sel,el=document)=>el.querySelector(sel), all=(sel,el=document)=>Array.from(el.querySelectorAll(sel));
const set=(selector,txt)=>{q(selector).textContent=txt};
const home=q('#home'),detail=q('#detail'),projectLinks=all('.project'),keys=["spectral", "monitoring", "webai", "parking", "campus"];
const labels=["초분광 AI 선별 시스템", "산업 설비 통합관제 시스템", "ZgAI · Zaemit 웹사이트 생성 AI 엔진", "차량번호 인식과 주차관제", "AI·SW CAMPUS"];
const code=n=>String(n).padStart(2,'0');
const pressed=(arr,t)=>arr.forEach(a=>a.setAttribute('aria-pressed',String(a===t)));
const scrollToEl=(el)=>{if(el)el.scrollIntoView({block:'start',behavior:'instant'});};
const title=document.title;
let expandedBeforePrint=null;
window.addEventListener('beforeprint',()=>{
 if(expandedBeforePrint!==null||detail.hidden)return;
 expandedBeforePrint=all('.case:not([hidden]) details:is(.hs20-fold,.v30-disclosure):not([open])');
 expandedBeforePrint.forEach(el=>{el.open=true});
});
window.addEventListener('afterprint',()=>{
 if(expandedBeforePrint===null)return;
 expandedBeforePrint.forEach(el=>{el.open=false});expandedBeforePrint=null;
});
const getHash=()=>location.hash.slice(1);
const media={'machine':['.rig-photo','초분광 카메라와 이동식 선별기 모형'],campHome:['.handset.front img','학사 일정과 공지를 함께 보는 Android 앱 홈'],campClub:['.handset.rear img','Android 앱에서 동아리 모집과 참여활동을 확인하는 화면'],lampBlue:['.lamp-set img','코발트색 조명'],lampRed:['.lamp-set>div:nth-child(2) img','오렌지색 조명']};
for(const host of all('[data-image]')){
 const [src,alt]=media[host.dataset.image],el=q(src).cloneNode(false);
 el.className='';el.removeAttribute('fetchpriority');el.loading='lazy';el.alt=alt;host.append(el)
}
const viewer=q('#screenViewer'),gallery=all('.phone-gallery .phone');
let selectedImage=0;
function showScreen(index){
 selectedImage=(index+gallery.length)%gallery.length;
 const img=q('img',gallery[selectedImage]).cloneNode(false);
 set('#screen-title',gallery[selectedImage].dataset.caption);
 set('#view-index',code(selectedImage+1)+' / '+code(gallery.length));
 const scroll=q('.dialog-scroll');
 scroll.replaceChildren(img);
 if(!viewer.open)viewer.showModal();
 scroll.scrollTop=0;
}
q('#open-viewer').addEventListener('click',()=>showScreen(0));
gallery.forEach((button,index)=>button.addEventListener('click',()=>showScreen(index)));
all('[data-view]').forEach(button=>button.addEventListener('click',()=>showScreen(selectedImage+Number(button.dataset.view))));
q('#close-viewer').addEventListener('click',()=>viewer.close());
viewer.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showScreen(selectedImage+(e.key==='ArrowLeft'?-1:1))}
});
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});

const indexModal=q('#r9-index'),zoom=q('#r9-zoom'),viewport=q('#full-view'),zoomPic=q('img',viewport),zoomSize=q('#pixel');
const menu=()=>{if(indexModal.open)indexModal.close();if(zoom.open)zoom.close()};
function openIndex(){
 const place=home.hidden?lastId:(['teaching','other','achievements'].includes(mainSection)?mainSection:'home');
 all('[data-chapter]').forEach(a=>{if(a.dataset.chapter===place)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 indexModal.showModal();
 const link=q('[aria-current]',indexModal),list=q('.r9tlist');
 list.scrollTop=link?Math.max(0,link.offsetTop-list.offsetTop-120):0;
}
all('[data-index]').forEach(b=>b.addEventListener('click',openIndex));
all('[data-close]').forEach(b=>b.addEventListener('click',()=>q('#'+b.dataset.close).close()));
[indexModal,zoom].forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
all('[data-mirror]').forEach(host=>{const img=q('#picture-'+host.dataset.mirror).cloneNode(false);img.removeAttribute('id');img.alt='통합관제 웹의 현장별 가동 현황 예시';host.append(img)});
let selectedGallery=null;
function fitZoom(full=false){
 viewport.classList.toggle('full-resolution',full);zoomSize.setAttribute('aria-pressed',String(full));zoomSize.textContent=full?'화면에 맞추기':'원본 크기';
 viewport.scrollLeft=0;viewport.scrollTop=0
}
function zoomSlide(delta){
 if(!selectedGallery)return;
 const book=selectedGallery;
 const idx=(book.pos+delta+book.shots.length)%book.shots.length;
 book.select(idx);
 zoom.classList.toggle('cb-single',book.shots.length===1);
 let pic=q('img',book.shots[idx]);
 zoomPic.src=pic.src;zoomPic.alt=pic.alt;
 set('#zoom-title',pic.alt);set('#zoom-page',code(idx+1)+' / '+code(book.shots.length));
 fitZoom();if(!zoom.open)zoom.showModal();
}
for(const frame of all('[data-gallery]')){
 const buttons=all('[data-gallery-pos]',frame),shots=all('.r9shot',frame),texts=all('.r9cap',frame);
 const book={shots,buttons,pos:0,select(i){this.pos=i;pressed(buttons,buttons[i]);shots.forEach((el,k)=>el.hidden=k!==i);texts.forEach((el,k)=>el.hidden=k!==i)}};
 buttons.forEach((el,i)=>{
  el.addEventListener('click',()=>book.select(i));
  el.addEventListener('keydown',e=>{
    if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();const k=(i+buttons.length+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1))%buttons.length;
    book.select(k);buttons[k].focus({preventScroll:true})
  })
 });
 shots.forEach(el=>el.addEventListener('click',()=>{selectedGallery=book;zoomSlide(0)}))
}
/* Workbench demonstration. Display bins contain four spatial points each. Original DN means are stored separately. */
(function recordedSample(){
 const hs=q('#workbench'),cubeBlock=q('#cube');
 const caps=all('.hs-cap',hs), choices=all('.hs-switch button',hs);
 const capBook={shots:caps,pos:1,select(i){this.pos=i;caps.forEach((el,k)=>el.hidden=k!==i);pressed(choices,choices[i])}};
 choices.forEach((b,i)=>b.addEventListener('click',()=>capBook.select(i)));
 caps.forEach((b,i)=>b.addEventListener('click',()=>{capBook.select(i);selectedGallery=capBook;zoomSlide(0)}));
 const session={"t":[0,31,47,62,94,109,125,156,172,187,203,234,250,265,281,312,328,344,375,390,406,422,453,469,484,515,531,547,562,594,609,625,640,672,687,703,734,750,765,797,812,828,844,875,890,906,922,953,969,984,1015,1031,1047,1062,1094,1109,1125,1140,1172,1187,1203,1234,1250,1265,1281,1312,1328,1344,1375,1390,1406,1422,1453,1469,1484,1515,1531,1547,1562,1594,1609,1625,1640,1672,1687,1703,1734,1750,1765,1781,1812,1828,1844,1875,1890,1906,1922,1953,1969,1984,2000,2031,2047,2062,2094,2109,2125,2156,2172,2187,2203,2234,2250,2265,2281,2312,2328,2344,2375,2390,2406,2422,2453,2469,2484,2500,2531,2547,2562,2594,2609,2625,2656,2672,2687,2703,2734,2750,2765,2781,2812,2828,2844,2875,2890,2906,2922,2953,2969,2984,3000,3031,3047,3062,3094,3109,3125,3156,3172,3187,3203,3234,3250,3265,3281,3312,3328,3344,3375,3390,3406,3422,3453,3469,3484,3515,3531,3547,3562,3594,3609,3625,3640,3672,3687,3703,3734,3750,3765,3781,3812,3828,3844,3875,3890,3906,3922,3953,3969,3984,4000,4031,4047,4062,4094,4109,4125,4140,4172,4187,4203,4234,4250,4265,4281,4312,4328,4344,4375,4390,4406,4422,4453,4469,4484,4500,4531,4547,4562,4594,4609,4625,4640,4672,4687,4703,4734,4750,4765,4797,4812,4828,4844,4875,4890,4906,4922,4953,4969,4984,5015,5031,5047,5062,5094,5109],"idx":3595,"dn":[[290.4,292.8,297.8,305.9,315.2,326.3,334.5,344.4,357.7,375.6,400.5,423.0,442.1,461.1,485.2,520.7,565.1,618.8,675.6,718.0,746.6,769.5,787.6,826.2,879.2,942.8,1017.7,1092.5,1162.2,1196.9,1225.7,1241.2,1242.7,1265.8,1280.9,1314.1,1363.6,1403.6,1489.4,1531.7,1559.6,1595.0,1618.0,1605.3,1596.9,1648.2,1644.7,1632.7,1662.1,1599.2,1558.2,1642.1,1675.0,1638.6,1651.2,1651.9,1595.0,1539.4,1498.0,1447.4,1398.5,1341.9,1279.7,1240.5,1211.6,1136.6,1048.8,999.0,988.4,967.9,915.1,861.6,832.1,813.9,780.0,727.2,672.9,629.8,599.6,574.3,549.2,523.4,500.7,483.7,472.9,463.9,450.8,436.5,423.3,412.9,406.3,401.5,396.0,386.9,375.4,363.2,353.0,345.4,338.0,335.2],[284.2,284.9,285.4,286.2,286.3,287.4,288.0,288.6,289.5,290.8,292.7,294.1,295.5,297.2,299.7,302.1,305.2,309.7,313.9,316.9,318.6,320.1,322.2,325.9,330.3,335.4,341.3,347.7,353.4,356.3,358.0,359.8,360.3,362.2,364.1,366.7,371.3,373.9,380.0,383.9,386.8,389.3,390.7,389.9,388.3,391.8,392.6,391.9,394.4,390.6,386.7,391.9,395.8,393.4,393.7,393.1,389.6,385.5,381.2,376.0,370.9,366.6,360.1,354.8,351.1,346.2,339.2,334.0,332.7,331.6,328.8,325.0,323.1,322.1,320.5,317.4,314.3,311.1,308.8,307.0,304.8,302.9,301.6,299.9,298.9,298.6,297.6,296.5,295.0,293.2,292.5,291.8,291.4,290.9,290.3,289.2,288.6,288.1,287.5,288.0]],"bands":[42,25,8]};
 const seek=q('#hs-seek'),play=q('#hs-play'),preview=q('.hs-preview'),line=q('#hs-line'),chart=q('#hs-chart'),volume=q('#hs-cube'),band=q('#hs-band'),shortcuts=all('.hs-fast button');
 const amount=new Intl.NumberFormat('ko-KR',{minimumFractionDigits:1,maximumFractionDigits:1});
 const nm=b=>Math.round(400+b*600/99),pad=i=>String(i).padStart(2,'0'),clamp=(i,max)=>Math.min(max,Math.max(0,i));
 const sec=i=>(session.t[i]/1000).toFixed(2),glyph=(v)=>amount.format(v);
 const colors=[[8,15,38],[17,56,132],[0,122,193],[23,188,192],[135,228,197],[255,229,143],[255,249,238]];
 const palette=new Uint8ClampedArray(128*4);
 for(let i=0;i<=127;i++){
  const w=i*6/127,lo=Math.min(Math.floor(w),5),d=w-lo;
  for(let j=0;j<3;j++)palette[i*4+j]=colors[lo][j]*(1-d)+colors[lo+1][j]*d;
  palette[i*4+3]=255;
 }
 const rawColor=new Uint32Array(palette.buffer);
 const transient=document.createElement('canvas');transient.width=transient.height=256;
 const layer=transient.getContext('2d'),heat=line.getContext('2d');
 const unit=heat.createImageData(256,100),unit32=new Uint32Array(unit.data.buffer);
 const plane=layer.createImageData(256,256),plane32=new Uint32Array(plane.data.buffer);
 let table=null,started=false,playing=false,raf=0,last=99,start=0;
 const dark='#182e52',edge='#6e8aba',quiet='#455b7b',primary='#214fff',teal='#078779';
 const font=(sz,weight=550)=>weight+' '+sz+'px Portfolio,Pretendard,"Malgun Gothic",sans-serif';
 function mark(c,points,stroke,width=1,fill='',dash=[]){
  c.beginPath();points.forEach((p,i)=>i===0?c.moveTo(...p):c.lineTo(...p));
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(stroke){c.setLineDash(dash);c.strokeStyle=stroke;c.lineWidth=width;c.stroke();c.setLineDash([])}
 }
 function label(c,str,x,y,size=14,color=quiet,align='center',weight=550){
  c.font=font(size,weight);c.textBaseline='middle';c.textAlign=align;c.fillStyle=color;c.fillText(str,x,y)
 }
 function disk(c,x,y,r,color,ring=0){
  c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill();
  if(ring){c.lineWidth=ring;c.strokeStyle='#fff';c.stroke()}
 }
 function initCanvas(cv,w,h){
  const c=cv.getContext('2d');c.setTransform(cv.width/w,0,0,cv.height/h,0,0);c.clearRect(0,0,w,h);
  c.lineJoin='round';c.lineCap='round';return c
 }
 function updateLine(v,force=false){
  const y=clamp(Math.round(v)-1,255);
  if(!force&&y===last)return;
  last=y;seek.value=y+1;
  const where=y<66?'시료 진입 전':y<=132?'시료 구간':'시료 통과 후';
  q('#hs-where').textContent=(y+1)+'번째 줄 · '+where;
  seek.style.setProperty('--hs-current',y/255*100+'%');
  preview.style.setProperty('--hs-y',(y+.5)/256*100+'%');
  q('#hs-time').innerHTML='<b>'+(y+1)+'</b> / 256줄 <i></i> '+sec(y)+'초';
  seek.setAttribute('aria-valuetext',(y+1)+'번째 줄, '+where+', '+sec(y)+'초');
  if(!table)return;
  for(let b=0;b<100;b++){
   const at=(b*256+y)*256;
   for(let x=0;x<256;x++)unit32[b*256+x]=rawColor[table[at+x]];
  }
  heat.putImageData(unit,0,0);
  line.setAttribute('aria-label',(y+1)+'번째 라인, 가로 1,024개 지점의 100개 밴드 신호. 파란색은 약한 신호, 밝은 노란색은 강한 신호.');
 }
 function mode(m){
  play.dataset.mode=m;
  preview.dataset.active=String(m==='playing'||m==='paused');
  const [txt,aria]=({init:['재생','저장된 256줄을 처음부터 재생'],playing:['일시 정지','촬영 기록 재생 일시 정지'],paused:['계속 재생','현재 위치에서 계속 재생'],end:['다시 재생','처음부터 다시 재생']})[m];
  q('span',play).textContent=txt;play.setAttribute('aria-label',aria)
 }
 function halt(m='paused'){
  playing=false;cancelAnimationFrame(raf);mode(m)
 }
 function tick(t){
  if(!playing)return;
  const elapsed=t-start;let i=last;
  while(i<255&&session.t[i+1]<=elapsed)i++;
  updateLine(i+1);
  if(i===255)halt('end');else raf=requestAnimationFrame(tick)
 }
 play.addEventListener('click',()=>{
  if(playing){halt();return}
  if(assembling)pauseBuild();
  const resume=play.dataset.mode==='paused'&&last<255;
  if(!resume)updateLine(1);
  start=performance.now()-session.t[last];playing=true;mode('playing');raf=requestAnimationFrame(tick)
 });
 seek.addEventListener('input',()=>{const v=+seek.value;halt(v>=256?'end':'paused');updateLine(v,true)});
 q('#hs-start').addEventListener('click',()=>{
  halt('init');scrollToEl(q('.hs-flow'));play.focus({preventScroll:true});play.click()
 });
 q('#hs-focus').addEventListener('click',()=>{halt('init');updateLine(100,true)});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)halt();if(document.hidden&&assembling)pauseBuild()});
 window.addEventListener('pagehide',()=>{if(playing)halt();if(assembling)pauseBuild()});
 window.addEventListener('beforeprint',()=>{if(playing)halt();stage(256);pauseBuild()});
 const build=q('#hs-build'),progress=q('#hs-progress');
 const sectionCanvas=document.createElement('canvas');
 sectionCanvas.width=256;sectionCanvas.height=100;
 const sectionCtx=sectionCanvas.getContext('2d');
 let built=256,assembling=false,assemblingFrame=0,begin=0;
 function stage(n){
  built=n;progress.textContent=n+' / 256줄';
  renderVolume(+band.value)
 }
 function pauseBuild(){
  cancelAnimationFrame(assemblingFrame);assembling=false;build.dataset.run='false';
  q('span',build).textContent=built===256?'조립 재생':'이어 보기';
  build.setAttribute('aria-label',built===256?'256줄의 큐브 조립 과정 재생':'큐브 조립 계속 재생');
 }
 function nextLine(now){
  if(!assembling)return;
  let i=built;
  while(i<256&&session.t[i]<=now-begin)i++;
  if(i!==built)stage(i);
  if(built===256)pauseBuild();else assemblingFrame=requestAnimationFrame(nextLine)
 }
 build.addEventListener('click',()=>{
  if(assembling){pauseBuild();return}
  if(playing)halt();
  if(built===256)stage(1);
  assembling=true;build.dataset.run='true';
  q('span',build).textContent='일시 정지';build.setAttribute('aria-label','큐브 조립 일시 정지');
  begin=performance.now()-session.t[built-1];
  assemblingFrame=requestAnimationFrame(nextLine)
 });
 function cutEnd(c,b,x,y,w,z){
  const row=built-1;
  for(let i=0;i<100;i++){
   const at=(i*256+row)*256;
   for(let j=0;j<256;j++)unit32[i*256+j]=rawColor[table[at+j]];
  }
  sectionCtx.putImageData(unit,0,0);
  c.save();c.globalAlpha=.84;c.drawImage(sectionCanvas,x,y,w,z);c.restore();
  mark(c,[[x,y],[x+w,y],[x+w,y+z],[x,y+z],[x,y]],'#3157ac',1.3);
  const offset=y+z*b/99;
  mark(c,[[x,offset],[x+w,offset]],'#63edff',1.6);
 }
 function renderVolume(b){
  const c=initCanvas(volume,500,268);
  const sz=volume.clientWidth>0&&volume.clientWidth<365?17:14;
  const X=143,Y=28,W=307,U=84,V=66,Z=113,s=Z*b/99;
  const face=d=>[[X,Y+d],[X+W,Y+d],[X+W-U,Y+V+d],[X-U,Y+V+d],[X,Y+d]];
  const f=built/256;
  if(f<1){
   const corners=[...face(0).slice(0,4)];
   mark(c,face(0),'#9daecc',1,'',[3,4]);mark(c,face(Z),'#9daecc',1,'',[3,4]);
   for(const [x,y] of corners)mark(c,[[x,y],[x,y+Z]],'#9daecc',1,'',[3,4]);
  }
  const left=X-U*f,front=Y+V*f,right=X+W-U*f;
  const shown=d=>[[X,Y+d],[X+W,Y+d],[right,front+d],[left,front+d],[X,Y+d]];
  const below=c.createLinearGradient(0,Y+Z,0,Y+Z+V);below.addColorStop(0,'#c7dbf1');below.addColorStop(1,'#b0c7e4');
  mark(c,shown(Z),'#93aace',1,below);
  mark(c,[[left,front],[right,front],[right,front+Z],[left,front+Z]],edge,1,'#dbe8f8');
  mark(c,[[right,front],[X+W,Y],[X+W,Y+Z],[right,front+Z]],edge,1,'#b7cde7');
  for(let k=1;k<10;k++){
   const d=Z*k/10;
   mark(c,[[left,front+d],[right,front+d],[X+W,Y+d]],'#91b0d3',.9);
  }
  if(table){
   for(let i=0,n=b*65536;i<65536;i++)plane32[i]=rawColor[table[n+i]];
   layer.putImageData(plane,0,0);
   c.save();c.transform(W/256,0,-U/256,V/256,X,Y+s);
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(transient,0,0,256,built,0,0,256,built);c.restore();
  }
  mark(c,shown(s),primary,1.6);
  if(b>2){
   mark(c,shown(0),'#7897bd',1.1,'',[4,4]);
   for(const [x,y] of [[left,front],[right,front],[X+W,Y],[X,Y]])mark(c,[[x,y],[x,y+s]],'#6a93c5',1.1,'',[4,4]);
  }
  mark(c,[[left,front+s],[right,front+s],[X+W,Y+s]],'#2f68f8',2.8);
  if(f<1&&table)cutEnd(c,b,left,front,W,Z);
  mark(c,[[left-10,front],[left-10,front+Z]],edge,1);
  mark(c,[[left-14,front],[left-6,front]],edge,1);mark(c,[[left-14,front+Z],[left-6,front+Z]],edge,1);
  mark(c,[[left-14,front+s],[left,front+s]],primary,1.3);disk(c,left-10,front+s,3.8,primary,1.2);
  label(c,'B'+pad(b),left-18,front+s,sz-1,primary,'right',700);
  if(f===1)label(c,'λ  100밴드',left-10,front-24,sz,dark);
  if(f<1){
   label(c,'X   가로 1,024지점',X-U+W/2,Y+V+Z+31,sz,dark);
   volume.setAttribute('aria-label',built+'번째 라인까지 큐브를 조립한 모습');
   return
  }
  mark(c,[[left,front+Z+11],[right,front+Z+11]],edge);
  for(const x of [left,right])mark(c,[[x,front+Z+7],[x,front+Z+15]],edge);
  label(c,'X   가로 1,024지점',(left+right)/2,front+Z+31,sz,dark);
  mark(c,[[right+10,front+Z+7],[X+W+10,Y+Z+7]],edge);
  for(const [x,y] of [[right+10,front+Z+7],[X+W+10,Y+Z+7]])mark(c,[[x-2.4,y-3],[x+2.4,y+3]],edge);
  c.save();c.translate((right+X+W)/2+24,front+Z-V/2+23);c.rotate(-Math.atan2(V,U));label(c,'Y   이동 256줄',0,0,sz,dark);c.restore();
  volume.setAttribute('aria-label','촬영 라인 256개를 쌓은 초분광 큐브 중 '+b+'번 밴드의 단면, 약 '+nm(b)+' 나노미터');
 }

 const cx=b=>62+b*416/99,cy=v=>184-v*160/2000;
 function renderChart(b){
  const c=initCanvas(chart,500,228);
  const fs=chart.clientWidth>0&&chart.clientWidth<370?17:14;
  for(const num of [0,500,1000,1500,2000]){
   const y=cy(num);mark(c,[[cx(0),y],[cx(99),y]],num===0?'#a9bad2':'#dfe6f0',1);
   label(c,num.toLocaleString('ko-KR'),cx(0)-11,y,fs,quiet,'right')
  }
  for(const num of [0,20,40,60,80,99])label(c,''+num,cx(num),cy(0)+20,fs);
  const shade=c.createLinearGradient(0,30,0,184);shade.addColorStop(0,'#214fff27');shade.addColorStop(1,'#214fff02');
  session.dn.forEach((arr,j)=>{
   const pts=arr.map((v,i)=>[cx(i),cy(v)]);
   if(!j)mark(c,[[cx(0),184],...pts,[cx(99),184]],null,0,shade);
   mark(c,pts,j?teal:primary,j?2.35:2.8);
  });
  mark(c,[[cx(b),cy(2000)],[cx(b),cy(0)]],'#546a94',1.15,'',[4,4]);
  for(let k=0;k<2;k++)disk(c,cx(b),cy(session.dn[k][b]),5.5,k?teal:primary,2);
  label(c,'B'+pad(b),cx(b),cy(2000)-13,fs-1,primary,'center',700);
  label(c,'밴드',47,cy(0)+20,fs-1,quiet,'right');
 }
 function updateBand(i){
  const b=clamp(Math.round(i),99);band.value=b;
  const obj=glyph(session.dn[0][b]),bg=glyph(session.dn[1][b]);
  q('#hs-lambda').textContent='약 '+nm(b).toLocaleString('ko-KR')+' nm';
  q('#hs-bn').textContent='밴드 '+b;
  q('#hs-obj').textContent=obj;q('#hs-bg').textContent=bg;
  shortcuts.forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.band===b)));
  const msg=b+'번 밴드, 약 '+nm(b)+' 나노미터, 시료 '+obj+' DN, 배경 '+bg+' DN';
  band.setAttribute('aria-valuetext',msg);chart.setAttribute('aria-label','HDPE와 배경의 평균 원신호 비교. '+msg);
  renderChart(b);renderVolume(b);band.dispatchEvent(new Event("sample-band"))
 }
 band.addEventListener('input',()=>updateBand(+band.value));
 shortcuts.forEach(el=>el.addEventListener('click',()=>updateBand(+el.dataset.band)));
 function graphPoint(e){
  const r=chart.getBoundingClientRect();if(!r.width)return;
  updateBand(((e.clientX-r.left)*500/r.width-62)*99/416)
 }
 chart.addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0){chart.setPointerCapture(e.pointerId);graphPoint(e)}});
 chart.addEventListener('pointermove',e=>{if(chart.hasPointerCapture(e.pointerId)&&e.buttons)graphPoint(e)});
 const onLayout=()=>{if(chart.clientWidth&&table)updateBand(+band.value)};
 if('ResizeObserver' in window){const ro=new ResizeObserver(onLayout);ro.observe(chart);ro.observe(volume)}else window.addEventListener('resize',onLayout);
 function decode(){
  if(started)return;started=true;
  const img=new Image();
  img.onload=()=>{
   const buf=document.createElement('canvas');buf.width=buf.height=2560;
   const ctx=buf.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);
   table=new Uint8Array(100*256*256);
   for(let b=0;b<100;b++){
    const tile=ctx.getImageData(b%10*256,Math.floor(b/10)*256,256,256).data;
    for(let i=0,n=b*65536;i<65536;i++)table[n+i]=tile[4*i];
   }
   buf.width=buf.height=1;
   updateLine(+seek.value,true);updateBand(+band.value);
   hs.dataset.replay='ready';
  };
  img.onerror=()=>{q('.hs-note span').textContent='표시용 데이터를 열지 못했습니다. 파일을 다시 열어 주세요.';hs.dataset.replay='failed'};
  img.src='assets/spectral/preview-bands.e2479a49a7.png';
 }
 updateLine(100,true);mode('init');updateBand(42);
 const watch=new MutationObserver(()=>{
  if(hs.getClientRects().length){decode();onLayout()}
  else{if(playing)halt();if(assembling)pauseBuild()}
 });
 for(const region of [q('#spectral'),detail])watch.observe(region,{attributes:true,attributeFilter:['hidden','style','class']});
 if('IntersectionObserver' in window){
  const visible=new IntersectionObserver(entries=>{
   if(entries.some(x=>x.isIntersecting)){decode();visible.disconnect()}
  },{rootMargin:'550px'});
  visible.observe(hs);visible.observe(cubeBlock)
 }
 document.fonts.ready.then(onLayout);
 if(hs.getClientRects().length)decode();
})();
/* Registered camera sessions. FX10+ is a single raw pixel. FX17e curves are means after per-pixel conversion. */
(function calibrationViews(){
 const {fx10,fx17}={"fx10":{"raw":[287,286,304,314,319,328,341,358,376,396,415,444,473,485,510,560,614,682,736,794,829,850,866,907,975,1048,1136,1224,1294,1328,1369,1397,1395,1413,1442,1484,1534,1599,1695,1734,1773,1811,1823,1808,1807,1869,1865,1844,1876,1812,1750,1862,1908,1857,1879,1888,1802,1750,1705,1656,1602,1532,1474,1428,1390,1312,1205,1134,1127,1103,1044,974,925,914,868,802,739,676,643,619,584,556,538,521,507,496,487,467,452,438,436,429,418,404,391,384,367,361,347,346],"dark":[283.21,281.035,288.77,286.685,282.485,284.99,287.28,288.22,288.465,283.315,280.725,283.115,287.3,280.86,283.135,286.01,283.505,285.55,283.19,287.41,287.24,281.795,284.495,279.855,284.89,285.25,283.835,283.35,285.36,287.735,284.295,285.35,288.415,283.825,283.04,286.06,287.655,289.03,284.755,283.63,291.63,285.855,279.445,281.03,287.525,281.085,285.87,288.645,285.835,285.58,284.03,284.065,288.535,283.735,284.9,287.64,284.625,280.525,285.235,286.09,284.305,283.945,288.935,288.185,284.105,289.505,285.33,278.475,282.66,289.57,282.835,284.805,280.805,291.56,282.315,282.33,287.75,281.68,281.595,287.275,282.65,285.385,285.655,285.67,286.32,286.635,288.05,283.64,285.545,284.83,288.335,284.595,282.17,283.585,281.73,288.59,283.035,284.07,284.945,290.365],"white":[317.35,322.01,340.465,349.985,358.905,376.055,396.305,418.015,444.565,471.49,512.155,552.17,594.8,626.415,674.25,750.985,835.275,940.04,1044.61,1131.02,1185.83,1225.34,1266.45,1339.635,1450.675,1575.78,1726.185,1870.315,2001.805,2070.755,2135.28,2166.695,2181.495,2225.295,2250.63,2329.22,2423.085,2509.415,2670.875,2735.785,2795.46,2846.35,2870.46,2835.915,2830.455,2919.63,2904.29,2884.72,2932.245,2808.805,2737.875,2886.7,2938.295,2860.715,2893.035,2882.05,2779.395,2674.83,2601.7,2517.16,2421.245,2292.98,2154.32,2058.495,1980.975,1831.88,1662.54,1575.495,1559.3,1535.5,1437.095,1351.385,1306.06,1288.065,1225.17,1132.635,1039.48,956.86,897.715,852.605,791.78,734.895,683.89,647.165,627.275,613.185,594.805,561.28,530.655,505.745,493.64,482.67,473.27,459.16,438.98,426.705,404.955,394.93,386.815,385.875],"r":[0.111013673,0.12117134,0.294612795,0.431516707,0.477820039,0.472300112,0.492731065,0.537616968,0.560762346,0.598830879,0.580196977,0.597963274,0.603902459,0.590759873,0.580046773,0.589257479,0.59897238,0.605738819,0.594691515,0.60050261,0.602900147,0.602202356,0.5921911,0.59176904,0.591970205,0.591036201,0.590817034,0.592735231,0.587633133,0.583428741,0.586014986,0.590880454,0.584542096,0.581608295,0.589025199,0.586317241,0.583650589,0.589974225,0.591020107,0.591467559,0.591641605,0.595644593,0.595733702,0.5976668,0.597529173,0.601814687,0.603085101,0.599117875,0.600876272,0.604948103,0.597417533,0.606283665,0.611174226,0.61050725,0.611203015,0.616849244,0.608222425,0.613737524,0.612901628,0.614014864,0.616627038,0.621221125,0.635292411,0.643850446,0.651726425,0.662935376,0.667777598,0.659608185,0.661376715,0.652869761,0.659439862,0.646172762,0.628326535,0.62462312,0.621182442,0.611157179,0.600282013,0.584022045,0.586582184,0.586781204,0.591892004,0.602022171,0.633658469,0.650991023,0.647240758,0.641142249,0.648563206,0.660423458,0.679103136,0.693343639,0.719246924,0.729041994,0.710779727,0.685832262,0.694880664,0.690801203,0.688689351,0.693938315,0.609158695,0.582504511],"a":[0.95462352,0.916600108,0.530748367,0.365002394,0.320735633,0.325781941,0.307390064,0.269527018,0.25122115,0.222695813,0.236424536,0.223325491,0.219033197,0.228589013,0.23653698,0.229694903,0.222593203,0.217714593,0.225708261,0.221485093,0.219754606,0.22025755,0.227538124,0.227847755,0.227700144,0.228385925,0.228546992,0.227139264,0.230893731,0.234012187,0.232091278,0.228500381,0.233184204,0.235369414,0.229866132,0.231867328,0.233847067,0.229166955,0.228397742,0.228069067,0.22794129,0.225012794,0.224947825,0.223540872,0.223640889,0.220537215,0.219621405,0.222487718,0.22121495,0.21828188,0.223722041,0.217324138,0.213834971,0.214309171,0.213814512,0.209820956,0.21593757,0.212017328,0.212609231,0.211821109,0.209977433,0.20675379,0.197026327,0.191214994,0.185934663,0.178528801,0.17536816,0.180713966,0.179551095,0.185173452,0.180824801,0.189651355,0.201814592,0.204381943,0.206780821,0.213847086,0.22164467,0.233570755,0.231671125,0.231523812,0.227757528,0.220387518,0.198144764,0.186425,0.188934147,0.193045601,0.188047692,0.18017751,0.168064266,0.159051463,0.143121988,0.137247458,0.148264974,0.16378209,0.158089772,0.160646915,0.161976635,0.158679128,0.215269551,0.23470071]},"fx17":{"wl":[927.72,931.23,934.74,938.26,941.77,945.29,948.8,952.31,955.83,959.34,962.86,966.37,969.89,973.4,976.92,980.43,983.95,987.47,990.98,994.5,998.01,1001.53,1005.05,1008.56,1012.08,1015.6,1019.12,1022.63,1026.15,1029.67,1033.19,1036.7,1040.22,1043.74,1047.26,1050.78,1054.3,1057.82,1061.34,1064.86,1068.38,1071.9,1075.42,1078.94,1082.46,1085.98,1089.5,1093.02,1096.54,1100.06,1103.58,1107.1,1110.62,1114.15,1117.67,1121.19,1124.71,1128.23,1131.76,1135.28,1138.8,1142.33,1145.85,1149.37,1152.9,1156.42,1159.94,1163.47,1166.99,1170.52,1174.04,1177.57,1181.09,1184.62,1188.14,1191.67,1195.19,1198.72,1202.24,1205.77,1209.3,1212.82,1216.35,1219.88,1223.4,1226.93,1230.46,1233.98,1237.51,1241.04,1244.57,1248.09,1251.62,1255.15,1258.68,1262.21,1265.74,1269.27,1272.8,1276.32,1279.85,1283.38,1286.91,1290.44,1293.97,1297.5,1301.03,1304.57,1308.1,1311.63,1315.16,1318.69,1322.22,1325.75,1329.28,1332.82,1336.35,1339.88,1343.41,1346.95,1350.48,1354.01,1357.54,1361.08,1364.61,1368.14,1371.68,1375.21,1378.75,1382.28,1385.81,1389.35,1392.88,1396.42,1399.95,1403.49,1407.02,1410.56,1414.1,1417.63,1421.17,1424.7,1428.24,1431.78,1435.31,1438.85,1442.39,1445.92,1449.46,1453.0,1456.54,1460.08,1463.61,1467.15,1470.69,1474.23,1477.77,1481.31,1484.84,1488.38,1491.92,1495.46,1499.0,1502.54,1506.08,1509.62,1513.16,1516.7,1520.24,1523.78,1527.33,1530.87,1534.41,1537.95,1541.49,1545.03,1548.57,1552.12,1555.66,1559.2,1562.74,1566.29,1569.83,1573.37,1576.92,1580.46,1584.0,1587.55,1591.09,1594.63,1598.18,1601.72,1605.27,1608.81,1612.36,1615.9,1619.45,1622.99,1626.54,1630.08,1633.63,1637.18,1640.72,1644.27,1647.82,1651.36,1654.91,1658.46,1662.0,1665.55,1669.1,1672.65,1676.19,1679.74,1683.29,1686.84,1690.39,1693.93,1697.48,1701.03,1704.58,1708.13,1711.68,1715.23],"curves":[{"a":[1.2782369,1.3104383,1.3326691,1.3460269,1.3532724,1.3568266,1.3584213,1.3585423,1.3593206,1.3582565,1.3582218,1.3567457,1.3566603,1.3545861,1.3545251,1.3527392,1.35213,1.3495408,1.349008,1.3464651,1.3454964,1.3424624,1.3413687,1.3386614,1.3374408,1.3342867,1.333437,1.3304804,1.3291428,1.3264545,1.3256265,1.3232109,1.3223997,1.3204322,1.3200522,1.3182709,1.3177393,1.3161414,1.3160911,1.3150179,1.3150014,1.3141976,1.3147322,1.31434,1.3149848,1.3151346,1.3159546,1.3163425,1.3171236,1.3173127,1.3183129,1.3189378,1.3199933,1.3206194,1.3212944,1.3218621,1.3225597,1.3229731,1.3234331,1.3236301,1.3236346,1.3236753,1.323374,1.3231008,1.3226347,1.3222204,1.3215154,1.321097,1.3203499,1.319869,1.3187139,1.3175759,1.3158144,1.3147565,1.3131607,1.312239,1.3108075,1.309727,1.3079053,1.3068931,1.3052438,1.3044207,1.3025446,1.3022069,1.3010621,1.3010289,1.2998604,1.2998075,1.2987723,1.2985291,1.2974346,1.2974255,1.2960888,1.2957075,1.2945881,1.2947935,1.2935714,1.293504,1.2927266,1.2929034,1.2920385,1.2926058,1.2917215,1.2928538,1.2917782,1.2927109,1.2918944,1.2925775,1.2919669,1.2923763,1.2918305,1.2925791,1.2916038,1.2925937,1.2915209,1.2919833,1.2908755,1.2911627,1.289574,1.2904748,1.289493,1.290565,1.2891806,1.2894768,1.2876667,1.2871445,1.2857322,1.2874238,1.2875054,1.2881729,1.2853617,1.2847441,1.2820719,1.2804566,1.2760741,1.2730322,1.2666533,1.2618986,1.2549237,1.2497616,1.243449,1.2394213,1.2355628,1.2336001,1.2299997,1.2291148,1.2270817,1.2267739,1.2253645,1.2245516,1.2222897,1.221786,1.219677,1.2189557,1.2168352,1.2167616,1.2148504,1.2156819,1.2150167,1.2161464,1.2159691,1.2178168,1.2180851,1.2200962,1.2205865,1.2223106,1.2226363,1.224022,1.2241006,1.2251691,1.2238643,1.2251818,1.2238064,1.2244914,1.2234746,1.2242473,1.2234669,1.2240977,1.2230281,1.2237805,1.2231451,1.2232034,1.2225331,1.2231785,1.2226046,1.2229658,1.2227448,1.2241789,1.2243354,1.2259353,1.2270164,1.2289072,1.2296706,1.2317669,1.2326594,1.234565,1.2353816,1.2369817,1.2372308,1.2381531,1.2383558,1.2395741,1.2395602,1.2403348,1.2405058,1.2409606,1.2404274,1.2407529,1.2396316,1.2382628,1.2347919,1.2305639,1.2244822,1.2183291,1.2112631,1.2044192,1.197403,1.188602,1.1828583,1.178837,1.1725121,1.1757671,1.1757867,1.175862],"name":"background","roi":[9,106,624,122],"n":76128,"r":[0.0566879,0.0535273,0.0515902,0.0505926,0.0501639,0.0500398,0.0500213,0.050126,0.05013,0.0503132,0.0503769,0.0505801,0.0506231,0.0508456,0.0508937,0.0511298,0.0512228,0.0515109,0.0516033,0.0519352,0.0520562,0.0524422,0.0525785,0.0529502,0.0531142,0.0535088,0.0536276,0.0540139,0.0541849,0.0545335,0.0546439,0.0549414,0.0550593,0.0553143,0.0553707,0.0556118,0.0556646,0.0558537,0.0558565,0.0559842,0.0559795,0.0560698,0.0559987,0.0560419,0.0559385,0.0559085,0.0557978,0.0557475,0.0556372,0.0555968,0.0554659,0.0553781,0.0552445,0.0551857,0.0551562,0.0550831,0.0549522,0.0548612,0.0548027,0.0547733,0.0547723,0.0547782,0.0548111,0.0548431,0.054901,0.0549503,0.0550289,0.0550937,0.0552055,0.0552872,0.0554466,0.0556063,0.0558292,0.0559805,0.0561968,0.0563354,0.0565329,0.0566914,0.0569341,0.0570793,0.0573079,0.0574283,0.0576992,0.0578264,0.0579232,0.0579388,0.0581039,0.0581175,0.0582566,0.0583032,0.0584603,0.0584612,0.0586392,0.0587041,0.0588554,0.0588447,0.0590127,0.0590257,0.0591435,0.0591123,0.059216,0.0591383,0.0592505,0.0590987,0.0592371,0.059118,0.0593219,0.0591634,0.0592273,0.0591793,0.0592467,0.059146,0.0592769,0.0591483,0.0592933,0.0592323,0.0593629,0.0593497,0.05956,0.0595021,0.0596756,0.0596026,0.0598399,0.0598268,0.0600571,0.0600793,0.0602545,0.060106,0.0601999,0.0601282,0.0605065,0.0606631,0.0610148,0.0612381,0.0618305,0.0622359,0.063106,0.0637749,0.0647838,0.0655379,0.0664783,0.0670877,0.0676219,0.0679662,0.068497,0.0686386,0.0689583,0.069003,0.0692481,0.0693588,0.0697247,0.0698181,0.0701576,0.0702831,0.0706212,0.0706419,0.0709254,0.0708668,0.0709655,0.0708007,0.0708278,0.0705463,0.0705031,0.0702109,0.0701523,0.0699024,0.0698611,0.0696259,0.0696465,0.0694571,0.0697095,0.0695404,0.0697396,0.069659,0.0697975,0.069711,0.0698287,0.0697419,0.0699465,0.0698326,0.0698395,0.0699978,0.0701091,0.0700025,0.0701159,0.0700583,0.0701268,0.0699148,0.0698936,0.0696576,0.0693849,0.0692583,0.0691246,0.068822,0.0686891,0.068407,0.0682973,0.0680587,0.0680104,0.0678271,0.06783,0.0676497,0.0676475,0.0675271,0.0675178,0.0674457,0.0675017,0.067461,0.0675284,0.0678047,0.0682912,0.0688823,0.0697135,0.0705254,0.0714141,0.0722196,0.0729932,0.0740992,0.0748046,0.0754688,0.0760645,0.0767259,0.0767298,0.0767316]},{"a":[0.7725749,0.776938,0.7808142,0.7816612,0.7815279,0.780977,0.7803382,0.7791827,0.7788555,0.777981,0.7777582,0.7769414,0.7773095,0.776821,0.7773956,0.7766671,0.7772869,0.7761087,0.7765739,0.7754079,0.7754762,0.7742819,0.7751707,0.7734661,0.7737909,0.7727333,0.7731346,0.7718932,0.772106,0.7711223,0.7717541,0.7708441,0.7710233,0.7704145,0.7712192,0.7705771,0.7713818,0.7711705,0.7718177,0.7718133,0.7725838,0.7728752,0.7743876,0.7749494,0.7765451,0.7774975,0.7790598,0.7798589,0.7816381,0.7828235,0.7850519,0.7868581,0.789384,0.7919255,0.7955048,0.8002723,0.8072088,0.8158456,0.8268995,0.8372693,0.8435053,0.8431479,0.8370416,0.827973,0.8197745,0.8143185,0.8115367,0.8100413,0.8090222,0.8082688,0.8076803,0.8077877,0.8084697,0.8101022,0.8115592,0.8132816,0.8146274,0.81604,0.8164559,0.8165376,0.8148467,0.8123987,0.809118,0.8066077,0.8036108,0.8016734,0.7998382,0.7989291,0.7978012,0.7974947,0.7967941,0.7968054,0.7962151,0.7966247,0.7964529,0.7971844,0.7967814,0.7974069,0.7975673,0.7985279,0.7987852,0.8004356,0.8010607,0.8028916,0.8037556,0.805708,0.8062817,0.807874,0.8083709,0.8098673,0.8106977,0.8127307,0.813363,0.8152475,0.8154977,0.8170597,0.8180275,0.8198332,0.8201324,0.8215074,0.8215574,0.8232901,0.823668,0.8257632,0.826152,0.8285145,0.8301555,0.8339369,0.836661,0.8400661,0.8400377,0.8415874,0.8405437,0.8396333,0.836412,0.8354291,0.8313628,0.8278901,0.8212971,0.8154541,0.8090357,0.8052816,0.8014997,0.7999565,0.7966113,0.7951592,0.7927331,0.791467,0.7894033,0.7885069,0.7855981,0.7852425,0.7833149,0.7825681,0.7804721,0.7805422,0.7794823,0.7800843,0.7801132,0.7811644,0.7811978,0.7830369,0.7832675,0.7849723,0.7861146,0.7884175,0.7892631,0.7906492,0.7909232,0.7924224,0.7922415,0.7931497,0.792513,0.7929028,0.7924749,0.7938688,0.7933393,0.7950404,0.7947923,0.7962461,0.796358,0.7978349,0.7982453,0.7990409,0.7998101,0.8009329,0.8019224,0.8043956,0.8062598,0.809965,0.8130745,0.816997,0.8206485,0.8265326,0.831781,0.8409759,0.8514407,0.8643727,0.8766586,0.8887588,0.8960805,0.9003466,0.9016992,0.8995357,0.8966425,0.9032084,0.9207869,0.9472386,0.975399,1.0027003,1.0215901,1.0327453,1.0314802,1.0230275,1.00605,0.9886601,0.9740534,0.9527202,0.9330387,0.9139553,0.9046147,0.9002548,0.9002612,0.9002806],"name":"PS","roi":[5,594,218,31],"n":6758,"r":[0.2009862,0.2050557,0.2087845,0.2118187,0.2140272,0.2157051,0.2167862,0.2177679,0.2181598,0.2186038,0.2187167,0.2189849,0.2187247,0.2188313,0.218493,0.2186063,0.2182368,0.2184922,0.2181001,0.218383,0.2181755,0.2184504,0.2179816,0.2184019,0.2181402,0.2184144,0.2180846,0.2183986,0.2181995,0.2183955,0.2179974,0.2182539,0.2180136,0.2181304,0.2177138,0.2178229,0.2173687,0.2173526,0.2169582,0.2168198,0.2163064,0.216105,0.2153113,0.2149161,0.2141173,0.2136017,0.2127486,0.2122259,0.2112614,0.2104995,0.2093431,0.2082648,0.2068529,0.2053136,0.2031924,0.2004203,0.1964251,0.1913273,0.185135,0.1795364,0.1762922,0.1764906,0.1796733,0.1844503,0.1888672,0.1918244,0.1933254,0.1941135,0.1945847,0.1948817,0.1950446,0.1948019,0.1941338,0.1930259,0.1919658,0.1908257,0.1898359,0.188868,0.1884024,0.1882381,0.1888995,0.1900963,0.1917253,0.1931084,0.1946072,0.1956684,0.1965827,0.1970808,0.1976295,0.1978258,0.1980716,0.1980244,0.1982068,0.1980086,0.1979711,0.1976357,0.1976774,0.197298,0.1971312,0.1966044,0.1963535,0.1955175,0.1950828,0.194155,0.1936323,0.1927525,0.1923533,0.1916231,0.1913049,0.1905156,0.1899447,0.1890074,0.1885847,0.1877323,0.1874532,0.1866467,0.1860931,0.1851414,0.1848571,0.1841204,0.1840034,0.1832797,0.1828828,0.1819022,0.1813733,0.180193,0.1792005,0.1773893,0.1759802,0.1744292,0.1739978,0.1732203,0.1734955,0.1737998,0.1748334,0.1750985,0.1764037,0.1777077,0.1803115,0.1828871,0.1855807,0.1872263,0.1887322,0.1893632,0.1907302,0.1913795,0.1924742,0.1930778,0.1940273,0.1944854,0.1956984,0.1959023,0.1966509,0.196912,0.1977279,0.1977731,0.1981654,0.1977898,0.1977621,0.1972695,0.1971206,0.1962952,0.1961413,0.1952823,0.1946678,0.1936036,0.1931937,0.1924646,0.1922894,0.1916112,0.1915827,0.1911554,0.1913675,0.1911451,0.1911889,0.1906174,0.1906475,0.1899206,0.1898304,0.1891278,0.1888717,0.1881406,0.1878213,0.1873392,0.1868726,0.1861961,0.185611,0.1844553,0.1835397,0.1818228,0.1803096,0.1784369,0.176731,0.1741518,0.1715982,0.167492,0.1627558,0.1571765,0.1520448,0.1473334,0.1445225,0.1429242,0.1424489,0.1432373,0.1443055,0.1418899,0.1354963,0.1265896,0.1179802,0.1104244,0.1055271,0.1027545,0.1028246,0.1046524,0.1084017,0.1122178,0.1158327,0.1212698,0.1267509,0.1323184,0.1353781,0.1382162,0.1382193,0.1381994]},{"a":[0.5030978,0.4870466,0.4681106,0.4519042,0.438366,0.4279694,0.4213296,0.4164981,0.4137238,0.4114307,0.4100141,0.4085148,0.4078544,0.4073043,0.4075114,0.4076258,0.4087803,0.4094993,0.4116573,0.4135523,0.4163979,0.4193093,0.4236174,0.4274409,0.4307873,0.4317944,0.4340262,0.4366866,0.4416712,0.4459135,0.4502374,0.4511851,0.4502842,0.4470926,0.4451797,0.441746,0.4388789,0.4352981,0.4328512,0.4310002,0.430348,0.4294801,0.4291847,0.427888,0.4271283,0.4259563,0.4255334,0.4252286,0.4260476,0.4266605,0.4280825,0.4292946,0.4303751,0.4307396,0.431063,0.4312734,0.432397,0.4341198,0.4375334,0.4429555,0.4513155,0.462179,0.4744408,0.4876408,0.5047641,0.529908,0.5590716,0.5779339,0.5817396,0.5844251,0.5966067,0.6168317,0.6371212,0.6515241,0.6656035,0.6893371,0.7206494,0.7541669,0.7863436,0.8139213,0.8295725,0.8286865,0.8076303,0.7711219,0.7293092,0.6913445,0.65892,0.6316795,0.608108,0.5881859,0.571427,0.5577466,0.5456127,0.5355262,0.526869,0.5196929,0.5131498,0.5080897,0.5039719,0.5011131,0.498898,0.4977107,0.4958721,0.4946131,0.4925613,0.4914235,0.4893466,0.4872826,0.484274,0.4821538,0.4799207,0.4786872,0.4770656,0.4767532,0.4755434,0.4757814,0.4757937,0.4771877,0.4780003,0.4806743,0.483233,0.4883393,0.4946354,0.5045431,0.5176019,0.5358444,0.5571032,0.5840058,0.6150124,0.6535261,0.6961507,0.7376595,0.7359588,0.7025063,0.6812379,0.6850846,0.6978021,0.713804,0.7164841,0.7092497,0.6986341,0.6885745,0.6784483,0.6735233,0.6657568,0.6532621,0.6376988,0.6257037,0.6144617,0.6045116,0.5938666,0.5831054,0.5678591,0.5525413,0.5375892,0.5268732,0.5181637,0.512667,0.5069024,0.5019316,0.4973669,0.4950305,0.4923726,0.4918415,0.4914198,0.4927044,0.4937371,0.4973173,0.500835,0.5054115,0.5096475,0.5165293,0.5245903,0.5300716,0.5218308,0.5071578,0.4951099,0.4899612,0.4853482,0.4820173,0.4785161,0.4763529,0.4730193,0.4712942,0.4700375,0.4701352,0.4709653,0.4729157,0.4747332,0.4776905,0.4800636,0.4835901,0.4865118,0.4912635,0.4948403,0.4994113,0.5034099,0.5079867,0.5117937,0.5164617,0.520648,0.5256906,0.5303286,0.5358612,0.5421708,0.5501764,0.5591956,0.5702125,0.5822727,0.5962069,0.610288,0.6253726,0.6398739,0.654297,0.6678011,0.6813984,0.6985329,0.7154348,0.7337945,0.7590613,0.7834641,0.7947114,0.7946968,0.7946855],"name":"HDPE","roi":[12,758,157,17],"n":2669,"r":[0.3307257,0.347625,0.3672144,0.3843902,0.398359,0.4094207,0.4164692,0.4216962,0.4247849,0.4272128,0.4287206,0.4302722,0.4309229,0.4315941,0.4313744,0.4312885,0.4301665,0.4292618,0.4270899,0.4252692,0.4224291,0.4194377,0.4151728,0.411376,0.4082175,0.4073564,0.4053504,0.4026137,0.3980434,0.3940017,0.390097,0.3892243,0.3903644,0.3931659,0.3952753,0.3984431,0.4013459,0.4047471,0.4071343,0.4090116,0.4096845,0.4105626,0.4109834,0.4121736,0.4129,0.4140607,0.4144965,0.4148231,0.4141706,0.4134379,0.412081,0.4108912,0.4099024,0.409482,0.409172,0.4089622,0.4079375,0.4061927,0.4028664,0.3976973,0.3898537,0.3799342,0.3690928,0.3577517,0.3436436,0.3239422,0.3025509,0.2896193,0.2871227,0.2853177,0.2773506,0.264677,0.2526186,0.2444228,0.2366238,0.2241073,0.208656,0.1933889,0.1798129,0.1690097,0.1632285,0.16359,0.1715674,0.1863201,0.2048364,0.2234001,0.2406936,0.2562793,0.2705477,0.2832978,0.2945229,0.3040431,0.3127386,0.3202326,0.3267995,0.3322998,0.3374977,0.341486,0.3448541,0.3470772,0.3488899,0.3499261,0.3515029,0.3526507,0.3542764,0.3552407,0.3570336,0.3588028,0.3613456,0.3632385,0.3650378,0.3660318,0.3673733,0.3677473,0.36869,0.3686047,0.3685623,0.367433,0.3665611,0.3642999,0.3619378,0.3576381,0.3522662,0.3443313,0.3338012,0.3198566,0.3044176,0.2860228,0.2661852,0.2437994,0.2211362,0.2014009,0.2021053,0.2179585,0.2287341,0.2267653,0.2203393,0.2125916,0.2113569,0.2149209,0.2201256,0.2252917,0.2305411,0.2331322,0.237194,0.2440918,0.2528316,0.2598279,0.2665674,0.2726831,0.279375,0.2863201,0.296498,0.307088,0.3177352,0.325714,0.3321569,0.3364809,0.3410556,0.3451042,0.3487069,0.350687,0.3527397,0.3531952,0.3534848,0.3524383,0.3515611,0.3487894,0.345882,0.3421813,0.3389065,0.3337138,0.3275445,0.3234363,0.3295365,0.3410093,0.3505254,0.3548495,0.3587938,0.3615778,0.3644716,0.3663758,0.3690992,0.3706372,0.3717747,0.3716311,0.3711652,0.3694344,0.3678051,0.3653659,0.3631296,0.3603203,0.3578492,0.3540678,0.3511345,0.3474299,0.3443136,0.3406461,0.3378048,0.3340937,0.3309208,0.3272089,0.3237489,0.3195261,0.3148628,0.3090775,0.3026231,0.2950712,0.2869163,0.2779509,0.2687135,0.2593692,0.2506496,0.2421541,0.2341175,0.2260863,0.2168972,0.2079484,0.19812,0.1865767,0.1753432,0.170252,0.1702585,0.1702601]}]}};
 const raw=q('#cb-raw'),ref=q('#cb-ref'),abs=q('#cb-abs'),sw=q('#sw-curve'),slider=q('#cb-band'),swSlider=q('#sw-band'),source=q('#hs-band');
 const shortcuts=all('[data-f10]'),swQuick=all('[data-f17]'),modes=all('[data-conversion]');
 const blue='#214fff',amber='#b55b12',slate='#778ba8',green='#007f72',plum='#7546cc';
 let b=+source.value,k=+swSlider.value,kind='r';
 const nf=Array.from({length:8},(_,n)=>new Intl.NumberFormat('ko-KR',{minimumFractionDigits:n,maximumFractionDigits:n}));
 const num=(n,d=0)=>nf[d].format(n),codeOf=n=>'B'+String(n).padStart(2,'0');
 const put=(id,value)=>{let el=q('#'+id);if(el.textContent!==value)el.textContent=value};
 const setSlider=(el,n,text)=>{el.value=n;el.style.setProperty('--cb-pc',(n/+el.max*100)+'%');el.setAttribute('aria-valuetext',text)};
 const row=(name)=>fx17.curves.find(x=>x.name===name),hh=row('HDPE'),ps=row('PS'),bg=row('background');
 q('#cb-mini').src=q('#hs-image').src;
 const calcWl=i=>Math.round(400+600*i/99);
 function changeFx10(i){
  source.value=Math.min(99,Math.max(0,i));source.dispatchEvent(new Event('input'));
 }
 function applyFx10(i){
  b=i;
  const r=fx10.r[i],a=fx10.a[i],dn=num(fx10.raw[i]),d=num(fx10.dark[i],3),w=num(fx10.white[i],3),lambda=num(calcWl(i)),rawMsg='시료 '+dn+' DN, 암전 '+d+' DN, 백색 '+w+' DN';
  put('cb-dn',dn);put('cb-dark',d);put('cb-white',w);
  put('cb-r',num(r*100,2)+'%');put('cb-a',num(a,4));put('cb-band-text',codeOf(i));put('cb-wavelength','약 '+lambda+' nm');
  put('cb-recipe','('+dn+' − '+d+') ÷ ('+w+' − '+d+') ≈ '+num(r,6));
  put('cb-log','−log₁₀('+num(r,6)+') ≈ '+num(a,6));
  setSlider(slider,i,codeOf(i)+', 약 '+lambda+' 나노미터, 반사율 '+num(r*100,2)+'%, 흡광도 '+num(a,4));
  shortcuts.forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.f10===i)));
  raw.setAttribute('aria-label',codeOf(i)+'에서 '+rawMsg);
  ref.setAttribute('aria-label',codeOf(i)+'의 반사율 '+num(r*100,2)+'%');abs.setAttribute('aria-label',codeOf(i)+'의 흡광도 '+num(a,4));
  paint10()
 }
 function applyFx17(i){
  k=Math.max(0,Math.min(223,i));const nm=num(fx17.wl[k],2);
  const fmt=s=>kind==='r'?num(s.r[k]*100,2)+'%':num(s.a[k],4);
  const title=kind==='r'?'영역별 평균 반사율':'영역별 평균 흡광도';
  put('sw-tit',title);put('sw-hd',fmt(hh));put('sw-ps',fmt(ps));put('sw-bg',fmt(bg));put('sw-index',codeOf(k));put('sw-nm',nm+' nm');
  const desc=codeOf(k)+', '+nm+' 나노미터, '+title+' HDPE '+fmt(hh)+', PS '+fmt(ps)+', 배경 '+fmt(bg);
  sw.setAttribute('aria-label',desc);
  swQuick.forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.f17===k)));
  modes.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.conversion===kind)));
  setSlider(swSlider,k,desc);paint17()
 }
 function scale(c){
  const w=c.clientWidth,h=c.clientHeight;
  const small=w<190,compact=w<265;
  const x0=small?25:compact?34:43,x1=w-(small?11:17),y0=small?14:20,y1=h-(small?19:23);
  return {w,h,small,compact,x0,x1,y0,y1}
 }
 function draw(cv,curves,max,ticks,ix,fmt){
  const {w,h,small,compact,x0,x1,y0,y1}=scale(cv);
  if(!w||!h)return;
  const r=Math.max(2,Math.min(window.devicePixelRatio||1,3));
  const tw=Math.round(w*r),th=Math.round(h*r);
  if(cv.width!==tw)cv.width=tw;if(cv.height!==th)cv.height=th;
  const ctx=cv.getContext('2d');
  ctx.setTransform(tw/w,0,0,th/h,0,0);ctx.clearRect(0,0,w,h);
  ctx.lineCap='round';ctx.lineJoin='round';ctx.textBaseline='middle';
  const n=curves[0].v.length-1;
  const x=i=>x0+(x1-x0)*i/n, y=f=>y1-(y1-y0)*f/max;
  function line(points,color,width=1,dash=[]){
   ctx.beginPath();ctx.setLineDash(dash);
   for(let i=0;i<points.length;i++)if(i===0)ctx.moveTo(...points[i]);else ctx.lineTo(...points[i]);
   ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();ctx.setLineDash([])
  }
  const fs=small?9:compact?10.5:w>460?12.5:11;
  function textAt(str,px,py,align='center',color='#526681',size=fs,weight=500){
   ctx.fillStyle=color;ctx.font=weight+' '+size+'px Portfolio,Pretendard,"Malgun Gothic",sans-serif';ctx.textAlign=align;ctx.fillText(str,px,py)
  }
  for(let j=0;j<=ticks;j++){
   if(h<122&&j%2===1&&j!==ticks)continue;
   const v=max*j/ticks,ty=y(v);
   line([[x0,ty],[x1,ty]],j?'#dfe6f0':'#b0bfd3',.85);
   textAt(fmt(v),x0-(small?4:7),ty,'right')
  }
  const xt=n===99?(w<235?[0,50,99]:[0,25,50,75,99]):w<420?[0,56,112,168,223]:[0,32,64,96,128,160,192,223];
  for(const u of xt)textAt(String(u),x(u),y1+(small?12:14));
  if(!small)textAt('밴드',x0-11,y1+14,'right','#66748a',Math.min(fs,11));
  for(const [ci,list] of curves.entries()){
   const pts=list.v.map((v,i)=>[x(i),y(v)]);
   if(ci===0){
    const gr=ctx.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,list.c+'22');gr.addColorStop(1,list.c+'03');
    ctx.beginPath();ctx.moveTo(x0,y1);for(const pt of pts)ctx.lineTo(...pt);
    ctx.lineTo(x1,y1);ctx.closePath();ctx.fillStyle=gr;ctx.fill()
   }
   line(pts,list.c,ci===0?(small?1.65:2.05):1.65,list.dash||[])
  }
  line([[x(ix),y0-1],[x(ix),y1]],'#445f88',1,[3.4,3.4]);
  for(const list of curves.slice().reverse()){
   ctx.beginPath();ctx.arc(x(ix),y(list.v[ix]),small?2.8:4,0,Math.PI*2);
   ctx.fillStyle=list.c;ctx.fill();ctx.lineWidth=1.45;ctx.strokeStyle='white';ctx.stroke()
  }
  textAt(codeOf(ix),Math.max(16,Math.min(w-16,x(ix))),small?6:9,'center',blue,fs,680);
 }
 function paint10(){
  draw(raw,[{v:fx10.raw,c:blue},{v:fx10.white,c:slate,dash:[4,3]},{v:fx10.dark,c:amber}],3200,4,b,v=>num(v));
  draw(ref,[{v:fx10.r,c:green}],.8,4,b,v=>num(v*100)+'%');
  draw(abs,[{v:fx10.a,c:plum}],1,4,b,v=>num(v,2))
 }
 function paint17(){
  draw(sw,[{v:hh[kind],c:blue},{v:ps[kind],c:amber},{v:bg[kind],c:slate,dash:[5,3]}],kind==='r'?.5:1.5,5,k,v=>kind==='r'?num(v*100)+'%':num(v,1))
 }
 function pick(cv,event){
  const {x0,x1}=scale(cv);
  const pos=(event.clientX-cv.getBoundingClientRect().left-x0)/(x1-x0);
  if(cv===sw)applyFx17(Math.round(223*pos));else changeFx10(Math.round(99*pos))
 }
 for(const cv of [raw,ref,abs,sw]){
  cv.addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0){cv.setPointerCapture(e.pointerId);pick(cv,e)}});
  cv.addEventListener('pointermove',e=>{if(e.buttons&&cv.hasPointerCapture(e.pointerId))pick(cv,e)})
 }
 slider.addEventListener('input',()=>changeFx10(+slider.value));
 source.addEventListener('sample-band',()=>{if(b!==+source.value)applyFx10(+source.value)});
 shortcuts.forEach(el=>el.addEventListener('click',()=>changeFx10(+el.dataset.f10)));
 swQuick.forEach(el=>el.addEventListener('click',()=>applyFx17(+el.dataset.f17)));
 modes.forEach(el=>el.addEventListener('click',()=>{kind=el.dataset.conversion;applyFx17(k)}));
 swSlider.addEventListener('input',()=>applyFx17(+swSlider.value));
 for(const el of [q('.cb-check'),q('.sw-zoom')]){
  el.addEventListener('click',()=>{selectedGallery={shots:[el],pos:0,select(){}};zoomSlide(0)})
 }
 const repaint=()=>{paint10();paint17()};
 const redraw=()=>{requestAnimationFrame(repaint)};
 if('ResizeObserver'in window){const ro=new ResizeObserver(repaint);for(const cv of [raw,ref,abs,sw])ro.observe(cv)}else window.addEventListener('resize',redraw);
 document.fonts.ready.then(repaint);
 window.addEventListener('beforeprint',repaint);
 for(const node of all('#hs20-fold-fx17e,#hs20-fold-calibration'))node.addEventListener('toggle',e=>{if(e.currentTarget.open)redraw()});
 window.addEventListener('afterprint',redraw);
 applyFx10(b);applyFx17(k)
})();
const replayPhotos=all('#spectral .r16-replay button');
replayPhotos.forEach((el,idx)=>el.addEventListener('click',()=>{
 selectedGallery={shots:replayPhotos,pos:idx,select(i){this.pos=i}};
 zoomSlide(0)
}));
zoom.addEventListener('close',()=>{
 if(selectedGallery)selectedGallery.shots[selectedGallery.pos].focus({preventScroll:true});
 selectedGallery=null;zoomPic.removeAttribute('src')
});
zoomSize.addEventListener('click',()=>fitZoom(!viewport.classList.contains('full-resolution')));
zoomPic.addEventListener('click',e=>{
 const r=zoomPic.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 const full=!viewport.classList.contains('full-resolution');
 fitZoom(full);
 if(full){viewport.scrollTo(Math.max(0,x*zoomPic.clientWidth-viewport.clientWidth*.5),Math.max(0,y*zoomPic.clientHeight-viewport.clientHeight*.5))}
});
all('[data-slide]').forEach(b=>b.addEventListener('click',()=>zoomSlide(Number(b.dataset.slide))));
zoom.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();zoomSlide(e.key==='ArrowRight'?1:-1)
 }
});
/* Illustrated geometry for one product, independent of the editor implementation. */
(function i2wExample(){
 const root=document.getElementById('i2w-example');
 if(!root)return;
 const buttons=Array.from(root.querySelectorAll('button[data-item]'));
 const boxes=[{id:0,x:14,y:20,right:206,bottom:146},{id:1,x:26,y:32,right:194,bottom:112},{id:2,x:26,y:120,right:166,bottom:134}];
 const within=(a,b)=>a.x<b.x&&a.y<b.y&&a.right>b.right&&a.bottom>b.bottom;
 function group(pool){
  return pool.filter(a=>!pool.some(b=>within(b,a))).sort((a,b)=>a.x-b.x||a.y-b.y)
   .map(a=>({...a,children:group(pool.filter(b=>within(a,b)))}))
 }
 function visit(nodes,origin){
  let start=origin;
  for(const n of nodes){
   const button=buttons[n.id];
   button.querySelector('span').textContent=n.y+' − '+start;
   button.querySelector('strong').textContent=(n.y-start)+' px';
   if(n.children.length)visit(n.children,n.y);
   start=n.bottom;
  }
 }
 visit(group(boxes),0);
 function choose(i){
  root.dataset.focus=String(i);
  buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
 }
 buttons.forEach((b,i)=>{
  b.addEventListener('click',()=>choose(i));
  b.addEventListener('keydown',ev=>{
   if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(ev.key))return;
   ev.preventDefault();
   const next=(i+(ev.key==='ArrowUp'||ev.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length;
   choose(next);buttons[next].focus({preventScroll:true});
  });
 });
})();
const movie=q('.video video'),frameButtons=all('[data-time]');
movie.poster=q('#za-poster').src;
const paperImg=q('#za-poster').cloneNode(false);paperImg.removeAttribute('id');paperImg.className='print-za';q('.video').append(paperImg);
zoomPic.removeAttribute('src');
let pendingFrame=null;
function seekChapter(){
 if(pendingFrame===null||movie.readyState<1) return;
 movie.currentTime=pendingFrame;
 pendingFrame=null;
}
movie.addEventListener('loadedmetadata',seekChapter);
frameButtons.forEach(b=>b.addEventListener('click',()=>{
 movie.pause();pendingFrame=Number(b.dataset.time);pressed(frameButtons,b);
 if(movie.readyState>=1)seekChapter();
 else if(movie.networkState!==2){movie.preload='auto';movie.load();}
 if(innerWidth<761)movie.scrollIntoView({block:'center',behavior:'instant'})
}));
movie.addEventListener('timeupdate',()=>{let s=null;for(const b of frameButtons){if(movie.currentTime+.02>=Number(b.dataset.time))s=b}pressed(frameButtons,s)});
let printState=null,printFilter=null;
window.addEventListener('beforeprint',()=>{
 if(printState!==null)return;printState=all('.r9note').map(el=>el.open);
 all('.r9note').forEach(d=>d.open=true);q('#work').append(q('.skills'));
 if(!home.hidden){printFilter=q('[data-filter][aria-pressed="true"]');if(printFilter!==filterButtons[0])filter(filterButtons[0])}
});
window.addEventListener('afterprint',()=>{
 if(printState){all('.r9note').forEach((x,i)=>x.open=printState[i]);q('#profile .wrap').append(q('.skills'));printState=null;if(printFilter&&printFilter!==filterButtons[0])filter(printFilter);printFilter=null}
});

const filterButtons=all('[data-filter]');
function filter(button){
 const kind=button.dataset.filter;
 pressed(filterButtons,button);
 let visible=0;
 for(let project of projectLinks){
  project.hidden=(kind!=='all'&&!project.dataset.kind.split(' ').includes(kind));
  if(!project.hidden)visible++;
 }
 q('.projects').classList.toggle('filtered',kind!=='all');set('#total',code(visible));set('#filter-result',button.textContent+' 프로젝트 '+visible+'개');
}
filterButtons.forEach(b=>b.addEventListener('click',()=>filter(b)));
let lastId='',lastFocus=null,projectOrigin=null,mainSection='home';
const chapterNav=q('#chapters');
let activeChapters=[];
const inlineSections=['work','profile','teaching','other','achievements','contact'];
const inlineIDs=new Set(['home',...inlineSections,...all('#home .folio-block [id]').map(el=>el.id)]);
const legacySections=new Set(['teaching','other','achievements']);
function canonical(raw){
 const [part,key,sub]=String(raw||'home').split('/');
 if(part==='archive'||raw==='case/leadership/teaching')return 'teaching';
 if(part==='case'&&key==='leadership')return sub==='mentoring'?'case/spectral/tests':'case/monitoring/path';
 if(part==='case'&&key==='documents')return 'other';
 if(part==='case'&&legacySections.has(key)){
  const dest=sub&&document.getElementById(sub);
  if(sub==='study')return 'study';
  return dest&&document.getElementById(key).contains(dest)?sub:key;
 }
 if(part==='case'&&keys.includes(key))return raw;
 if(keys.includes(part))return 'case/'+part;
 return inlineIDs.has(part)?part:'home';
}
function buildChapters(article){
 if(chapterNav.dataset.current===article.id)return;
 chapterNav.dataset.current=article.id;
 chapterNav.replaceChildren();
 chapterNav.scrollLeft=0;
 activeChapters=all(':scope > section[data-short]',article).map(section=>{
  const a=document.createElement('a');
  a.href='#case/'+article.id+'/'+section.id;
  a.textContent=section.dataset.short;
  chapterNav.append(a);
  return {a,section}
 });
}
function caseTarget(article,anchor,reveal=true){
 if(!anchor||!article)return;
 const node=document.getElementById(anchor);
 if(!node||!article.contains(node))return;
 const nested=node.closest('details');
 if(reveal)for(let d=nested;d;d=d.parentElement?.closest('details'))d.open=true;
 return nested?.querySelector(':scope > summary')||node;
}
function markLocation(a,current){
 if(current){if(!a.hasAttribute('aria-current'))a.setAttribute('aria-current','location')}
 else if(a.hasAttribute('aria-current'))a.removeAttribute('aria-current');
}
function currentMenu(){
 const bottom=Math.ceil(window.scrollY+innerHeight)>=document.documentElement.scrollHeight-3;
 if(home.hidden){
  let match=null;
  for(const entry of activeChapters){
   if(entry.section.getBoundingClientRect().top<=Math.max(115,innerHeight*.31))match=entry;
  }
  if(bottom)match=activeChapters.at(-1);
  for(const entry of activeChapters){
   markLocation(entry.a,entry===match);
   if(entry===match&&chapterNav.scrollWidth>chapterNav.clientWidth){
    const x=entry.a.getBoundingClientRect(),r=chapterNav.getBoundingClientRect();
    if(x.left<r.left||x.right>r.right)chapterNav.scrollLeft+=x.left-r.left-12;
   }
  }
 }else{
  let current='home';
  const offset=Math.max(q('#header').getBoundingClientRect().height+40,Math.min(235,innerHeight*.27));
  for(const id of inlineSections)if(document.getElementById(id).getBoundingClientRect().top<=offset)current=id;
  if(bottom)current='contact';
  mainSection=current;
 }
 all('.desktop a,.navbar .get').forEach(a=>markLocation(a,a.hash==='#'+(home.hidden?'work':mainSection)));
}
let ticking=false;
const notifyScroll=()=>{if(!ticking){requestAnimationFrame(()=>{ticking=false;currentMenu()});ticking=true}};
window.addEventListener('scroll',notifyScroll,{passive:true});
window.addEventListener('resize',notifyScroll,{passive:true});
function setFocus(el){
 if(!el||!el.isConnected)return;
 if(!el.matches('a,button,input,[tabindex]'))el.setAttribute('tabindex','-1');
 el.focus({preventScroll:true});
}
function go(raw,restore=false,byClick=false){
 if(viewer.open)viewer.close();
 menu();
 const hash=canonical(raw),[head,key,anchor]=hash.split('/');
 const wasDetail=home.hidden;
 const idx=head==='case'?keys.indexOf(key):-1;
 const active=idx!==-1;
 document.body.classList.toggle('reading',active);
 if(active!==home.hidden){home.hidden=active;detail.hidden=!active}
 for(const article of all('.case'))article.hidden=!active||article.id!==key;
 if(!active || key!=='webai') movie.pause();
 else if(movie.preload==='none') { movie.preload='auto'; movie.load(); }
 if(active)q('#safezone-clip').pause();
 const saved=restore&&Number.isFinite(history.state?.y);
 if(active){
  lastId=key;
  if(restore)projectOrigin=history.state?.from||null;
  const article=document.getElementById(key),heading=q('h1',article),last=idx===keys.length-1;
  document.title=heading.textContent+' · 김진산';
  set('#case-index',code(idx+2)+' / 09');
  q('#next').href=last?'#teaching':'#case/'+keys[idx+1];
  set('#next-title',last?'강의 및 강사 활동':labels[idx+1]);
  q('#next small').textContent=last?'07　다음 항목':code(idx+3)+'　다음 프로젝트';
  buildChapters(article);
  const section=caseTarget(article,anchor);
  if(saved)window.scrollTo(0,history.state.y);
  else if(section)scrollToEl(section);
  else window.scrollTo(0,0);
  setFocus(section||heading);
 }else{
  document.title=title;
  const el=document.getElementById(head)||home;
  if(saved){
   window.scrollTo(0,history.state.y);
   if(wasDetail&&lastFocus&&!lastFocus.hidden&&home.contains(lastFocus))setFocus(lastFocus);
  }else{
   const delta=Math.abs(el.getBoundingClientRect().top);
   const anim=byClick&&!wasDetail&&delta<innerHeight*2.35&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
   if(head==='home')window.scrollTo({top:0,left:0,behavior:anim?'smooth':'instant'});
   else el.scrollIntoView({block:'start',behavior:anim?'smooth':'instant'});
   if(byClick||wasDetail)setFocus(el);
  }
 }
 currentMenu();
}
let nativeHistory=false;
try{history.scrollRestoration='manual';history.replaceState({page:getHash()||'home'},'',location.href);nativeHistory=true}catch(e){}
function navigate(raw,source=null){
 const hash=canonical(raw);
 if(!home.hidden&&hash.startsWith('case/')){
  lastFocus=source&&home.contains(source)?source:null;
  projectOrigin=lastFocus?{hash:mainSection,y:window.scrollY}:null;
 }
 if(nativeHistory){
  try{
   if(getHash()!==hash){
    history.replaceState({...history.state,page:getHash()||'home',y:window.scrollY},'',location.href);
    history.pushState({page:hash,from:hash.startsWith('case/')?projectOrigin:null},'','#'+hash);
   }
  }catch(e){nativeHistory=false}
  if(nativeHistory){go(hash,false,true);return}
 }
 if(getHash()!==hash)location.hash=hash;else go(hash,false,true);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();navigate(a.getAttribute('href').slice(1),a);
});
q('[data-back]').addEventListener('click',()=>{
 const card=q('[data-id="'+lastId+'"]');
 if(card?.hidden)filter(filterButtons[0]);
 const sameCard=card===lastFocus&&projectOrigin?.hash==='work';
 navigate('work');
 if(card){
  if(sameCard&&Number.isFinite(projectOrigin.y))window.scrollTo(0,projectOrigin.y);
  const r=card.getBoundingClientRect();
  if(r.top>innerHeight*.68||r.bottom<145)card.scrollIntoView({block:'center',behavior:'instant'});
  setFocus(card);
 }
 currentMenu();
});
window.addEventListener('popstate',()=>{if(nativeHistory)go(getHash(),true)});
window.addEventListener('hashchange',()=>{if(!nativeHistory||history.state?.page!==getHash())go(getHash())});


all('[data-print]').forEach(el=>el.addEventListener('click',()=>window.print()));
let copyTimer;
q('#copy').addEventListener('click',async()=>{
 const address=q('.email-row a').textContent.trim();
 let ok=false;
 try{await navigator.clipboard.writeText(address);ok=true}
 catch(err){
  const ta=document.createElement('textarea');ta.value=address;ta.readOnly=true;ta.className='sr';document.body.append(ta);ta.select();
  try{ok=document.execCommand('copy')}catch(e){}
  ta.remove();q('#copy').focus({preventScroll:true});
 }
 set('#copy-status',ok?'이메일을 복사했습니다.':'주소를 길게 눌러 복사해 주세요.');
 q('#copy use').setAttribute('href',ok?'#i-check':'#i-copy');
 clearTimeout(copyTimer);copyTimer=setTimeout(()=>{set('#copy-status','');q('#copy use').setAttribute('href','#i-copy')},2800)
});
for(const wrapper of all('[data-steps]')){
 const b=all('button',wrapper),panels=all('.step-content>div',wrapper);
 b.forEach((item,i)=>item.addEventListener('click',()=>{pressed(b,item);panels.forEach((p,j)=>p.hidden=j!==i)}))
}
function onChoice(attr,draw){
 const els=all('[data-'+attr+']');
 const activate=el=>{pressed(els,el);draw(Number(el.dataset[attr]))};
 els.forEach(el=>el.addEventListener('click',()=>activate(el)));
 activate(els.find(x=>x.getAttribute('aria-pressed')==='true')||els[0]);
}
const seq30=q('#arrival-rows'), a30=q('[data-result="a"]',seq30), b30=q('[data-result="b"]',seq30);
onChoice('arrival',inverted=>{
  const order=inverted?[b30,a30]:[a30,b30];
  order.forEach((el,i)=>q('.arr30-pos',el).textContent=i?'두 번째':'첫 번째');
  seq30.replaceChildren(...order);
  set('#match-basis',inverted?'형상 재확인':'크기와 이동 순서');
  set('#arrival-note',inverted?'A가 앞서지만 B의 결과가 먼저 도착했습니다. 형상을 다시 대조해 PS 판정을 B에 연결합니다.':'A의 결과가 먼저 도착했습니다. 크기와 이동 순서를 바탕으로 PP는 A에, PS는 B에 연결합니다.');
});
let pieces=1;
function runBelt(){
 let active=q('#dedup').checked,quantity=active?pieces:4;
 const slots=q('#frames');slots.replaceChildren();
 for(let i=0;i<4;i++){
  let b=pieces===2&&i>=2,signal=!active||i===0||(pieces===2&&i===2);
  let el=document.createElement('div');el.className='frame'+(signal?' active':'');
  let x=pieces===1?26+16*i:32+(i%2)*36;
  el.innerHTML='<span>FRAME '+code(i+1)+'</span><div class="belt"><i class="'+(b?'other':'')+'" style="--x:'+x+'%">'+(b?'B':'A')+'</i></div><b>'+(signal?'신호 전송':'반복 검출')+'</b>';
  slots.append(el);
 }
 q('#pulses').innerHTML=quantity+'<small>회</small>';
 set('#pulseSummary',active?(pieces===1?'네 번 감지한 A에 대해 제어 요청을 한 번만 보냅니다. 분출 시점은 물체의 이동에 맞춥니다.':'A와 B의 재질은 같아도 위치와 감지 시각이 다릅니다. 조각마다 한 번씩 신호를 보냅니다.'):'검출할 때마다 신호를 보냅니다. 조각 '+pieces+'개에 신호가 총 4회 발생합니다.');
}
const scene=q('#r9scan');
function updateScan(){
 const i=Number(q('[data-trial][aria-pressed="true"]').dataset.trial),mask=q('[data-mask="1"]').getAttribute('aria-pressed')==='true';
 all('[data-scan]').forEach((f,k)=>f.hidden=k!==i);
 scene.classList.toggle('has-mask',mask);
 set('#component-count','검출 후보 '+(mask?1:2)+'개');
 const result=i===2?'이 시료는 두 조건 모두 기준 위치와의 겹침이 0.5 미만입니다.':'시료의 위치 판정은 두 조건에서 같습니다.';
 set('#scan-message',(mask?'오른쪽 띠가 빠지고 시료 후보 하나가 남습니다. ':'오른쪽의 밝은 띠까지 별도 물체로 잡습니다. ')+result)
}
onChoice('trial',updateScan);onChoice('mask',updateScan);

onChoice('pieces',i=>{pieces=i;runBelt()});q('#dedup').addEventListener('change',runBelt);
const mat=['HDPE','PP','PS'],grades=[["0100020002","0100112101","1021222022"],["0000000000","0101111211","2222222222"],["0000000000","0111111211","2222222222"]];
const words={same:'정답 유지',fix:'새 정답',miss:'계속 오답',loss:'새 오답'};
const actual=i=>Math.floor(i/10),pred=(g,i)=>Number(grades[g][actual(i)][i%10]);
const success=(g,i)=>pred(g,i)===actual(i),kind=(g,i)=>success(g,i)?(success(0,i)?'same':'fix'):(success(0,i)?'loss':'miss');
const specId=i=>mat[actual(i)]+' '+code(1+i%10);
const matrix=q('#matrix');
let choice=17,condition=2;
const dotlist=[];
const selectSample=(i,switchFocus=false)=>{
 choice=i;
 dotlist.forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.tabIndex=i===j?0:-1});
 const result=mat[pred(condition,i)];
 q('#sample').innerHTML='<b>시료 '+specId(i)+'</b> '+ (condition===0?'A에서 '+result+'로 판정했습니다. '+(success(0,i)?'정답':'오답')+'입니다.':'A의 판정 '+mat[pred(0,i)]+' → '+['A','B','C'][condition]+'의 판정 '+result+'　·　'+words[kind(condition,i)]);
 if(switchFocus)dotlist[i].focus({preventScroll:true})
};
for(let i=0;i<30;i++){
 if(!(i%10)){let label=document.createElement('span');label.textContent=mat[actual(i)];matrix.append(label)}
 let b=document.createElement('button');b.type='button';b.textContent=code(i%10+1);b.addEventListener('click',()=>selectSample(i));
 b.addEventListener('keydown',e=>{const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-10,ArrowDown:10}[e.key];if(step){e.preventDefault();selectSample((i+30+step)%30,true)}});
 matrix.append(b);dotlist.push(b);
}
onChoice('grade',g=>{
 condition=g;const counts={same:0,fix:0,miss:0,loss:0};
 dotlist.forEach((b,i)=>{let state=kind(g,i);counts[state]++;b.className=state;
  b.setAttribute('aria-label',specId(i)+' 시료, '+mat[pred(g,i)]+' 판정, '+(g===0?(success(g,i)?'정답':'오답'):words[state]));
 });
 let names=g?words:{same:'정답',miss:'오답'};
 q('#legend').innerHTML=Object.keys(names).map(s=>'<span class="'+s+'">'+names[s]+' '+counts[s]+'</span>').join('');
 set('#method',['A · 12월 7일 촬영분으로 학습하고 10일 촬영분 30건을 평가했습니다. 각 칸을 선택하면 시료별 판정을 볼 수 있습니다.','B · 같은 시료 번호에 해당하는 평가 대상을 제외하고, 12월 10일 촬영분을 학습에 추가했습니다. 색상은 A와 비교한 변화입니다.','C · B의 학습 자료에서 기존 촬영분의 가중치를 1에서 0.5로 낮췄습니다. 색상은 A와 비교한 변화입니다. 각 칸을 선택해 판정을 확인할 수 있습니다.'][g]);
 selectSample(choice);
});
let tries=1;
function notice(n){
 tries=n;set('#attempt',n+'회');set('#notice-msg',n===1?'첫 실행에서 알림을 한 건 저장했습니다.':'같은 일정과 사용자 조합을 확인했습니다. '+(n-1)+'번의 재실행에서 새 알림을 추가하지 않았습니다.')
}
q('#retry-notice').addEventListener('click',()=>notice(tries+1));q('#reset-notice').addEventListener('click',()=>notice(1));
onChoice('net',i=>{
 set('#sent',(i+1)+'회');set('#stored',i===2?'2건':'1건');set('#pending',i===0?'1건':'0건');
 set('#net-caption',['기록 A는 중앙에 저장됐지만 저장 확인이 현장에 도착하지 않았습니다. 현장은 A를 전송 목록에 유지합니다.','현장에서 A를 다시 보냈습니다. 중앙은 이미 저장한 A를 중복 집계하지 않고, 현장은 저장 확인을 받은 뒤 A를 대기 목록에서 뺍니다.','A와 시각이 같은 별개의 기록 B가 도착했습니다. 기록이 다르므로 B를 추가하고 저장 확인을 보냅니다.'][i])
});
onChoice('look',i=>{
 q('#mini-store').classList.toggle('banner',!!i);
 set('#block-title',i?'슬라이드 배너':'상품 목록');
 set('#block-text',i?'상품별 가격이 사라지고 슬라이드 표시가 나타납니다. 이미지를 넘겨 볼 수 있는 배너 블록을 선택합니다.':'각 사진 아래에 이름과 가격이 반복됩니다. 각 상품을 따로 편집할 수 있는 목록 블록을 선택합니다.');
});
(function parkingScreens(){
 const root=document.getElementById('pk-console');
 const btns=[...root.querySelectorAll('[data-part]')];
 const desc=[...root.querySelectorAll('#pr-description>span')];
 const pane=root.querySelector('.pr-detail-shot');
 const locator=root.querySelector('.pr-area');
 const pic=root.querySelector('#pr-crop .r9shot>img').cloneNode(false);
 pic.alt='';pane.appendChild(pic);
 const cuts=[null,[1,30,784,78,88,46],[267,440,812,104,88,12],[1279,69,475,117,78,39]];
 function focusOn(i){
  locator.hidden=pane.hidden=!i;
  if(!i)return;
  const [x,y,w,h,ratio,top]=cuts[i];
  Object.assign(locator.style,{left:x/1756*100+'%',top:y/911*100+'%',width:w/1756*100+'%',height:h/911*100+'%'});
  Object.assign(pane.style,{left:(100-ratio)/2+'%',top:top+'%',width:ratio+'%',aspectRatio:w+'/'+h});
  Object.assign(pic.style,{width:1756/w*100+'%',left:-x/w*100+'%',top:-y/h*100+'%'});
 }
 function show(i){
  focusOn(i);
  root.dataset.spot=String(i);
  btns.forEach((button,k)=>button.setAttribute('aria-pressed',String(i===k)));
  desc.forEach((item,k)=>{item.hidden=i!==k;});
 }
 btns.forEach((button,i)=>button.addEventListener('click',()=>show(i)));
 function bind(buttons){
  buttons.forEach((button,i)=>button.addEventListener('keydown',ev=>{
   if(!['ArrowLeft','ArrowUp','ArrowRight','ArrowDown','Home','End'].includes(ev.key))return;
   ev.preventDefault();
   const delta=['ArrowRight','ArrowDown'].includes(ev.key)?1:-1;
   const next=ev.key==='Home'?0:ev.key==='End'?buttons.length-1:(buttons.length+i+delta)%buttons.length;
   buttons[next].focus({preventScroll:true});buttons[next].click();
  }));
 }
 bind(btns);bind([...document.querySelectorAll('#parking [data-ocr]')]);
 show(0);
})();
onChoice('ocr',i=>{
 q('#plate-result').innerHTML=["<span>1</span><span>2</span><span>3</span><span>가</span><span>4</span><span>5</span><span>6</span><mark>1</mark>","<span>1</span><span>2</span><span>3</span><mark>나</mark><span>4</span><span>5</span><span>6</span><span>7</span>","<span>1</span><span>2</span><span>3</span><span>가</span><span>4</span><span>5</span><span>6</span><span>7</span>"][i];
 set('#plate-status',['마지막 숫자 7을 1로 읽었습니다. 차량번호 한 건을 오답으로 집계합니다.','가운데 한글 가를 나로 읽었습니다. 숫자가 모두 맞아도 오답입니다.','여덟 글자가 모두 일치해 정답 한 건으로 집계합니다.'][i]);
});
const mentorNote=document.createElement('div');
mentorNote.className='t27-caption';
const mentorship={shots:all('.mentor-visual'),pos:0,select(i){
 this.pos=i;
 const tpl=this.shots[i].closest('.student-outcome').querySelector('template');
 if(!tpl)return;
 mentorNote.replaceChildren(tpl.content.cloneNode(true));
 zoom.classList.add('t27-lesson');
 viewport.append(mentorNote);
}};
zoom.addEventListener('close',()=>{
 if(!zoom.classList.contains('t27-lesson'))return;
 zoom.classList.remove('t27-lesson');
 mentorNote.remove()
});
mentorship.shots.forEach((button,i)=>button.addEventListener('click',()=>{
 mentorship.select(i);selectedGallery=mentorship;zoomSlide(0)
}));
const safeClip=q('#safezone-clip');
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(!entry.isIntersecting&&!entry.target.paused&&!document.fullscreenElement)entry.target.pause()});
 observer.observe(safeClip);
}
const initialLanding=canonical(getHash());
go(getHash());
const firstTop=window.scrollY;
document.fonts.ready.then(()=>{
 if(!home.hidden&&initialLanding!=='home'&&initialLanding===canonical(getHash())&&Math.abs(firstTop-window.scrollY)<48){
  const node=document.getElementById(initialLanding);
  if(node&&Math.abs(node.getBoundingClientRect().top-q('#header').offsetHeight)<320)scrollToEl(node);
 }
 if(home.hidden&&getHash().split('/').length===3&&scrollY>0){
  const section=caseTarget(document.getElementById(lastId),getHash().split('/')[2],false);
  if(section&&Math.abs(section.getBoundingClientRect().top-80)<220)scrollToEl(section);
 }
 currentMenu();
});
})();

