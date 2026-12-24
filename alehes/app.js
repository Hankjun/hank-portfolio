const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const paths={book:'<path d="M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2v15"/>' ,
all:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
picture:'<rect x="3" y="3.5" width="18" height="17" rx="2"/><circle cx="8.5" cy="9" r="1.7"/><path d="m4 18 5-5 3.5 3.5M11 15l5-5 5 5"/>',
bottle:'<path d="M9 7V2h6v5M8 7h8l2 3v10a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V10zM9.5 13h5M9.5 16h3"/>',
shapes:'<circle cx="8.6" cy="14.6" r="6.2"/><path d="m14 2 8 8-8 8-8-8z"/>',
face:'<path d="M17 21c-2-4-1-5 1-8a7 7 0 0 0-6-11c-3.8 0-6.3 2.2-6.4 6L3 12l2.7.8.4 3.2c.2 2.4 3.3 1.4 4.5 1l.6 4M8 9c1 1 2 1 3 0"/>',
sun:'<circle cx="12" cy="12" r="4.6"/><path d="M12 1.7v2.5M12 19.8v2.5M1.7 12h2.5m15.6 0h2.5M4.7 4.7l1.8 1.8m11 11 1.8 1.8m0-14.6-1.8 1.8m-11 11-1.8 1.8"/>',
lotus:'<path d="M12 19c-4-5-4.2-10 0-16 4.2 6 4 11 0 16Zm0 0C6 19 2 15 2 8c2.5.2 5 1.5 7 4m3 7c6 0 10-4 10-11-2.5.2-5 1.5-7 4M3 20c3 1.3 6 1.5 9-1 3 2.5 6 2.3 9 1"/>',
lab:'<path d="M8 2h8m-6 0v7L4 19a1.5 1.5 0 0 0 1.5 2.3h13A1.5 1.5 0 0 0 20 19L14 9V2M7 14c4-2 6 2 10 0"/>',
bookmark:'<path d="M5 21V4c0-1 .6-1.5 1.5-1.5h11C18.4 2.5 19 3 19 4v17l-7-4.5z"/>',
info:'<circle cx="12" cy="12" r="9.4"/><path d="M12 11v5.5M12 7.4v.4"/>',
search:'<circle cx="10.5" cy="10.5" r="7.6"/><path d="m16.4 16.4 5 5"/>',
close:'<path d="m5 5 14 14M19 5 5 19"/>',prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>'
};
for(const n of [2,3])paths[n===3?'grid':'large']=Array.from({length:n*n},(_,i)=>'<rect x="'+(2+(i%n)*21/n)+'" y="'+(2+Math.floor(i/n)*21/n)+'" rx="0.9" width="'+(21/n-2)+'" height="'+(21/n-2)+'" fill="currentColor" stroke="none"/>').join('');
function icon(id){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+paths[id]+'</svg>'}
$$('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
$('.wave').innerHTML='<svg viewBox="0 0 280 164" fill="none" stroke="#7ecfc4" stroke-opacity=".32" stroke-width=".75">'+Array.from({length:27},(_,i)=>'<path d="M-15 '+(80+i*3)+' Q36 '+(30+i*5.4)+' 126 '+(91+i*2)+' T300 '+(10+i*5.7)+'"/>').join('')+'</svg>';
let cat=0,items=[],index=0,favorites=new Set();
try{favorites=new Set(JSON.parse(localStorage.getItem('alehes.saved')||'[]'))}catch(err){}
const gallery=$('#gallery'),nav=$('nav'),detail=$('#detail'),empty=$('#empty'),input=$('input'),form=$('form');
function matches(w,i){return i===0||(i===10&&w.product)||i===w.cat||(i===8&&favorites.has(w.id))}
nav.innerHTML=sections.map(([label,symbol],i)=>(i===8?'<div class="rule"></div>':'')+'<button data-cat="'+i+'">'+icon(symbol)+label+'<b></b></button>').join('');
for(const n of [9,10])nav.insertBefore(nav.querySelector('[data-cat="'+n+'"]'),nav.children[1]);
function updateNav(){
  $$('nav button').forEach(b=>{const i=+b.dataset.cat;
    b.setAttribute('aria-pressed',i===cat);
    b.querySelector('b').textContent=i===9?24:works.filter(w=>matches(w,i)).length;
  });
}
function photo(w,lazy=false){
  const poster=w.en?'<span class="poster"><strong>'+w.title+'</strong><small>'+w.en+'</small><em>ALEHES</em></span>':'';
  return '<span class="photo '+w.id+'"><img '+(lazy?'loading="lazy"':'')+' src="images/'+w.id+'.webp" alt="'+w.title+' · '+w.tags+'">'+poster+'</span>';
}
function draw(){
  const query=input.value.trim().toLowerCase();
  refreshEdition();
  $('#products').hidden=cat!==10;
  for(const btn of skuButtons){
    const key=btn.dataset.sku;
    btn.setAttribute('aria-pressed',key===sku);
    $('#'+key+'-card').hidden=cat!==10||!!query||sku!==key;
  }
  if(cat===10){$('h1').textContent='产品档案';$('.heading span').textContent='PRODUCT ARCHIVE'}items=(cat===9?group():works).filter(w=>(cat===9||matches(w,cat))&&(cat!==10||w.product===sku)&&query.split(/\s+/).every(word=>[productKeywords[w.product]||'',w.code,w.title,w.en,w.tags,w.caption,w.series,sections[w.cat][0],'ALEHES 爱俐海斯'].join(' ').toLowerCase().includes(word)));
  updateNav();
  $('#status').textContent=sections[cat][0]+'，'+items.length+' 幅作品';
  gallery.innerHTML=items.map((w,i)=>'<button class="tile" data-index="'+i+'" aria-label="查看'+w.title+'">'+photo(w,i>2)+(w.code?'<span class="legend"><b>'+w.code+'</b>'+w.title+'</span>':'')+'<span class="overlay">'+w.title+icon('expand')+'</span>'+(favorites.has(w.id)?'<span class="saved">'+icon('bookmark')+'</span>':'')+'</button>').join('');
  empty.hidden=!!items.length;
  if(!items.length){
    $('#empty i').innerHTML=icon(query?'search':'bookmark');
    $('#empty h2').textContent=query?'没有找到相关作品':'还没有收藏作品';
    $('#empty p').textContent=query?'试试「水」「花瓣」或「晨光」':'点开喜欢的图片，选择「收藏」即可保存在这里。';
  }
}
function choose(i,section=0){
  if(cat===10||i===10){try{history.replaceState(null,'',location.href.split('#')[0]+(i===10?'#'+sku:''))}catch(err){}}
  selected=section;cat=i;input.value='';form.hidden=true;$('#openSearch').hidden=false;
  draw();$('#archive').scrollIntoView({block:'start'});nav.querySelector('[aria-pressed=true]').scrollIntoView({behavior:'auto',block:'nearest',inline:'nearest'});
}
nav.onclick=e=>{const b=e.target.closest('button');if(b)choose(+b.dataset.cat)};
$('#empty button').onclick=()=>choose(0);
$('#top').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
$('#about').onclick=()=>$('#intro').showModal();
$('#openSearch').onclick=()=>{form.hidden=false;$('#openSearch').hidden=true;input.focus()};
$('#clear').onclick=()=>{choose(cat);$('#openSearch').focus()};
form.onsubmit=e=>{e.preventDefault();input.blur()};
input.oninput=draw;
input.onkeydown=e=>{if(e.key==='Escape')$('#clear').click()};
function layout(n){
  gallery.style.setProperty('--columns',n);
  gallery.style.setProperty('--mobile',n===3?2:1);
  $$('.layout button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.size===n));
}
$$('.layout button').forEach(b=>b.onclick=()=>layout(+b.dataset.size));
function mark(){
 const selected=favorites.has(items[index].id);
 $('#save').classList.toggle('active',selected);
 $('#save').setAttribute('aria-pressed',selected);
 $('#save').innerHTML=icon('bookmark')+(selected?'已收藏':'收藏');
}
function show(i){
 index=(i+items.length)%items.length;
 const w=items[index];
 $('#art').innerHTML=photo(w);
 $('#category').textContent=(w.code||sections[w.cat][0])+'  /  '+w.series;
 $('#title').textContent=w.title;
 $('#caption').textContent=w.caption;
 $('#tags').textContent=w.tags.split(' ').map(s=>'#'+s).join(' ');
 $('#color').innerHTML=w.palette.split(' ').map(hex=>'<i style="background:#'+hex+'" title="#'+hex.toUpperCase()+'" aria-label="配色 #'+hex+'"></i>').join('');
 $('#seeProduct').hidden=!w.product||cat===10;
 $('#note').textContent=w.product?'AI 复刻与创意演绎 · 包装以实物为准。':editions.some(e=>e[0]===w.title)?'型录配色 · '+w.palette.toUpperCase().split(' ').map(x=>'#'+x).join('  '):w.cat===7?'成分主题示意图，不代表产品配方。':[2,4,5].includes(w.cat)?'AI 概念影像，产品以实际包装为准。':'ALEHES 品牌概念影像 · AI 创作';
 $('#pos').textContent=(index+1)+' / '+items.length;
 $('#prev').hidden=$('#next').hidden=items.length<2;
 mark();
 if(!detail.open)detail.showModal();
 detail.scrollTop=0;
}
gallery.onclick=e=>{const b=e.target.closest('.tile');if(b)show(+b.dataset.index)};
$('#save').onclick=()=>{
 const id=items[index].id;
 if(favorites.has(id))favorites.delete(id);else favorites.add(id);
 try{localStorage.setItem('alehes.saved',JSON.stringify([...favorites]))}catch(err){}
 mark();updateNav();
};
detail.onclose=()=>{
  if(jumpTo){sku=jumpTo;jumpTo=null;choose(10);return}
  if(!items[index])return;const id=items[index].id;
  draw();const i=items.findIndex(w=>w.id===id);
  const tile=gallery.children[i<0?0:i];if(tile)tile.focus({preventScroll:true});
};
$('#next').onclick=()=>show(index+1);
$('#prev').onclick=()=>show(index-1);
$$('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close();
  d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
});
document.addEventListener('keydown',e=>{
 if(detail.open){if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)}
 else if(!$('#intro').open&&e.key==='/'&&document.activeElement!==input){e.preventDefault();$('#openSearch').click()}
});
let x,y;
$('#art').ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
$('#art').ontouchend=e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)show(index-Math.sign(dx))};
const skuButtons=$$('#products button');
const productKeywords={
 cleanser:'001 焕颜净润洁面膏 100g renewal hydrating cleanser',
 cream:'002 面霜 50g anti-wrinkle resurfacing cream 玻色因 神经酰胺',
 soothing:'006 沁润柔肤面膜 28ml hydra-soothing facial mask 红花 蓝底 粉花 透明质酸钠 二裂酵母发酵产物溶胞产物 海藻糖 银耳提取物 甜菜碱 铁皮石斛茎提取物 甘草酸二钾 尿囊素',
 mask:'005 面膜 28ml 5片 生物多糖焕颜面膜 bio-polysaccharides facial mask 二裂酵母发酵产物溶胞产物 透明质酸钠 铁皮石斛茎提取物 羟乙基纤维素 银耳多糖',
 essence:'004 精华水 100ml 生物多糖焕颜精华水 bio-polysaccharides essence lotion 半乳糖酵母样菌发酵产物滤液 透明质酸钠 铁皮石斛茎提取物 羟乙基纤维素 银耳多糖',
 hand:'003 手霜 护手霜 40g 手部护理 花鸟 bio-polysaccharides nourishing hand cream'
};
let sku='soothing',jumpTo=null;
for(const btn of skuButtons){
 if(location.hash==='#'+btn.dataset.sku){sku=btn.dataset.sku;cat=10}
 btn.onclick=()=>{sku=btn.dataset.sku;choose(10)};
}
$$('.pack').forEach(btn=>btn.onclick=()=>show(items.findIndex(w=>w.id===btn.dataset.image)));
$('#seeProduct').onclick=()=>{jumpTo=items[index].product;detail.close()};
draw();

window.addEventListener('hashchange',function(){
 const key=location.hash.slice(1);
 if(detail.open)detail.close();
 if(Object.prototype.hasOwnProperty.call(productKeywords,key)){sku=key;choose(10)}
 else if(!key){choose(0);window.scrollTo(0,0)}
});

if(cat===10)$('#archive').scrollIntoView();
function studio(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
 if(!gl)return null;
 const p=gl.createProgram();
 function shader(k,src){
   const s=gl.createShader(k);gl.shaderSource(s,src);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
   gl.attachShader(p,s);
 }
 shader(gl.VERTEX_SHADER,`
 attribute vec2 uv;
 uniform vec3 scale, spin, shift;
 uniform vec2 size;
 uniform float ring;
 varying vec3 n,v;
 mat2 r(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}
 vec3 turn(vec3 a){
  a.yz=r(spin.x)*a.yz;a.xz=r(spin.y)*a.xz;a.xy=r(spin.z)*a.xy;return a;
 }
 void main(){
  float a=uv.x*6.283185,b=ring>0.?uv.y*6.283185:(uv.y-.5)*3.14159265;
  vec3 norm=vec3(cos(a)*cos(b),sin(a)*cos(b),sin(b));
  vec3 pt=vec3(cos(a),sin(a),0.)*ring+scale*norm;
  v=turn(pt)+shift;
  n=turn(normalize(norm/scale));
  gl_Position=vec4(v.xy*size,-v.z*.29,1.-v.z*.065);
 }`);
 shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec3 n,v;
 uniform vec3 tint;
 uniform float time;
 float box(float p,float w,float f){return 1.-smoothstep(w,w+f,abs(p));}
 float glow(float x,float y){return exp(-x*x*y);}
 void main(){
   vec3 N=normalize(n), V=normalize(vec3(-v.xy*.065,1.));
   float c=abs(dot(N,V));
   vec3 R=reflect(-V,N);
   float u=R.x+.32*R.y+.17*R.z+.08*sin(time*.62+v.y*4.);
   float h=R.y-.23*R.x+.13*sin(v.x*3.+time*.48);
   float fres=pow(1.-c,3.);
   vec3 col=mix(tint,vec3(1.),.19+.42*c+.10*R.y);
   float line=h+.49+.23*sin(2.8*u+time*.28);
   float band=box(line,.11,.26);
   col=mix(col,tint*.69,.68*band);
   col=mix(col,tint*.3,.75*box(u-.82,.014,.095)*smoothstep(.0,.8,-R.z));
   col=mix(col,tint*.3,.55*box(u+.9,.013,.07));
   col*=1.-.66*glow(c-.215,130.);
   col+=.43*tint*glow(c-.32,250.);
   col+=vec3(.55)*glow(c-.106,800.);
   float spec=box(u+.48,.08,.038)*box(h-.61,.25,.05);
   spec+=box(u+.30,.019,.015)*box(h-.62,.22,.04);
   spec+=box(u-.66,.049,.016)*box(h-.42,.21,.04);
   spec+=box(h-.92,.044,.04)*.96;
   spec+=box(line+.18,.017,.025)*.73+.7*glow(line+.24,66.);
   spec+=.83*box(h+.88,.024,.02);
   spec+=.85*box(u-.9,.018,.01)*box(h-.33,.35,.07);
   spec+=2.7*pow(max(dot(R,normalize(vec3(-.48,.6,.66))),0.),75.);
   spec+=1.6*pow(max(dot(R,normalize(vec3(.56,-.7,-.45))),0.),62.);
   col=mix(col,vec3(1.),clamp(spec+fres*.46,0.,1.));
   col+=.15*max(spec-1.,0.);
   float alpha=clamp(.51+.36*(1.-c)+spec*.5+band*.23,.0,1.);
   gl_FragColor=vec4(col,alpha);
 }`);
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 gl.useProgram(p);
 const loc=k=>gl.getUniformLocation(p,k),vars={};
 for(const k of ['size','scale','spin','shift','time','ring','tint'])vars[k]=loc(k);
 function mesh(a,b){
  const points=[],idx=[];
  for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){
    points.push(i/a,j/b);
    if(i<a&&j<b){let k=i*(b+1)+j;idx.push(k,k+b+1,k+1,k+1,k+b+1,k+b+2)}
  }
  const vert=gl.createBuffer(),index=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,vert);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
  return {vert,index,count:idx.length};
 }
 const fine=mesh(132,72),low=mesh(44,26),uv=gl.getAttribLocation(p,'uv');
 gl.enableVertexAttribArray(uv);
 gl.enable(gl.CULL_FACE);gl.enable(gl.BLEND);
 gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 const aqua=[.016,.73,.71],rose=[1,.38,.44],violet=[.52,.4,.97],honey=[1,.58,.03],water=[.43,.85,.89];
 const sin=Math.sin,cos=Math.cos;
 function paint(t,scene,x,y){
  const w=canvas.width,h=canvas.height,d=Math.min(w/3.35,h/2.69);
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(vars.size,2*d/w,2*d/h);gl.uniform1f(vars.time,t);
  const lift=.051*sin(.86*t),a=.16*sin(t*.56)+x,b=.12*cos(.63*t)+y;
  function shape(color,pos,rot,axis,r=0,small=false,back=false){
    const m=small?low:fine;
    gl.bindBuffer(gl.ARRAY_BUFFER,m.vert);gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.index);
    gl.uniform3fv(vars.tint,color);gl.uniform3fv(vars.scale,axis);gl.uniform3fv(vars.spin,rot);
    gl.uniform3f(vars.shift,pos[0],pos[1]+lift,pos[2]);gl.uniform1f(vars.ring,r);
    gl.cullFace(back?gl.FRONT:gl.BACK);
    gl.drawElements(gl.TRIANGLES,m.count,gl.UNSIGNED_SHORT,0);
  }
  function drop(col,X,Y,R,T){
    shape(col,[X+.08*sin(t*.48+T)+x*.08,Y+.07*cos(t*.77+T)+y*.13,.33],[0,0,0],[R,R,R],0,true);
  }
  if(scene===0){
    const ring=back=>shape(aqua,[-.185,.055,0],[.23+b,-.64+a,.52+.12*sin(.35*t)],[.233,.233,.29],.825,false,back);
    ring(true);
    shape(rose,[.31,-.28,.09],[1.04+b*.56,.1+a*.43,.11+.12*cos(.68*t)],[1.08,.88,.14]);
    ring(false);
    drop(rose,.91,.72,.181,0);drop(water,1.23,.46,.057,1.5);
    drop(aqua,-1.03,-.67,.115,1.2);drop(water,-1.27,-.44,.046,2.8);
  }else if(scene===1){
    for(let i=-2;i<=2;i++){
      const phase=t*.6+i*.91;
      shape(i%2===0?aqua:violet,[.17*sin(phase)+i*.036,i*(.4+.037*sin(t*.7)),-i*.035],[1.27+b*.44+.1*sin(phase),a+.28*i,.2+.16*cos(phase)],[1.14-i*i*.106,.66,.104]);
    }
    drop(violet,-1.1,.63,.14,1.8);drop(water,1.14,-.32,.126,.2);drop(aqua,.86,.96,.065,3.1);
  }else{
    shape(aqua,[-.24,.13,0],[.23+b,-.49+a,-.22],[.98,.97,.24]);
    shape(rose,[-.02,-.53,-.1],[1.34+b*.44,-.18+a,.26+.14*cos(.64*t)],[1.39,.8,.12]);
    shape(honey,[.34+.14*cos(.71*t)+a*.16,.02+.18*sin(.71*t),.37],[.1+b,.36+a,.14],[.64,.64,.56]);
    drop(honey,-.98,.76,.116,.4);drop(rose,1.13,.71,.085,2);drop(water,-.84,-.96,.116,1.8);
  }
 }
 return paint;
}
(function(){
const root=$('#dna'),glass=$('#glass'),canvas=$('#object'),play=$('#playback'),phases=$$('.phase');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduce.matches,visible=true,scene=0,elapsed=0,t=0,prev=0,loop=0,paint;
let dx=0,dy=0,x=0,y=0,start=null;
const copy=[
 ['先听你说','洗完脸，脸颊有一点紧。','护肤的第一步，是听见自己的感受。'],
 ['把差别讲清楚','一瓶水、一支乳、一罐霜。','同样写着保湿，为什么肤感各不相同？'],
 ['由你来选','回到洗手台前，给自己五分钟。','今天，哪些步骤让你觉得舒服？']
];
function fallback(){
 paint=null;glass.classList.remove('live');canvas.hidden=true;
 $('.gesture span').textContent='点击切换';
 glass.setAttribute('aria-label','点击切换品牌主题');
 $('#rescue').style.backgroundImage='url(images/i'+(scene+1)+'.webp)';
}
function frame(){if(paint)paint(t,scene,x,y)}
function resize(){
 const scale=Math.min(window.devicePixelRatio||1,1.8,1500/Math.max(1,glass.clientWidth));
 canvas.width=Math.round(glass.clientWidth*scale);canvas.height=Math.round(glass.clientHeight*scale);
 frame();
}
function change(i,manual){
 scene=i;elapsed=0;dx=dy=0;root.dataset.scene=String(i);
 phases.forEach((btn,k)=>btn.setAttribute('aria-pressed',k===i));
 $('#folioNo').textContent='0'+(i+1);
 $('#folioEn').textContent=editions[i][1];
 $('#promise').textContent=copy[i][0];$('#story').innerHTML=copy[i].slice(1).join('<br>');
 $('#readSeries span').textContent='走进'+editions[i][0];
 if(!paint)fallback();if(paused){x=0;y=0}
 if(!reduce.matches&&!paused&&glass.animate){
  $('.prose').animate([{opacity:.08,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease-out'});
  (paint?canvas:$('#rescue')).animate([{opacity:.1,transform:'translateY(10px) scale(.94)'},{opacity:1,transform:'none'}],{duration:750,easing:'ease-out'});
 }
 if(manual)root.style.setProperty('--elapsed',paused?1:0);
 frame();
}
function run(ms){
 loop=0;
 if(!visible||document.hidden||paused)return;
 if(ms-prev>=30){
   const dt=Math.min(.08,(ms-prev)/1000);prev=ms;
   t+=dt;
   if(!start&&!$('#compass').open&&!root.matches(':focus-within'))elapsed+=dt;
   if(elapsed>12)change((scene+1)%3,false);
   root.style.setProperty('--elapsed',elapsed/12);
   x+=(dx-x)*.13;y+=(dy-y)*.13;frame();
 }
 loop=requestAnimationFrame(run);
}
function playback(){
 play.setAttribute('aria-label',paused?'播放动画':'暂停动画');
 play.querySelector('path').setAttribute('d',paused?'M7 4v16l12-8z':'M7 5h3v14H7zm7 0h3v14h-3z');
 root.style.setProperty('--elapsed',paused?1:elapsed/12);
 if(!loop&&!paused&&visible&&!document.hidden)loop=requestAnimationFrame(run);
}
play.onclick=()=>{paused=!paused;play.blur();playback()};
phases.forEach((btn,k)=>btn.onclick=e=>{change(k,true);if(e.detail)btn.blur()});
$$('[data-page]').forEach(btn=>btn.onclick=()=>choose(+btn.dataset.page));
$('#readSeries').onclick=()=>choose(9,scene+1);
$('.logo').onclick=e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();window.scrollTo({top:0,behavior:reduce.matches?'auto':'smooth'});$('.signature').focus({preventScroll:true})}};
const map=$('#compass');
$('#mapOpen').onclick=()=>map.showModal();
document.querySelectorAll(".branches button").forEach((btn,i)=>btn.onclick=()=>{map.close();change(i,true);choose(9,i+1)});
glass.onpointerdown=e=>{
 if(e.button!==0)return;
 start={sx:e.clientX,sy:e.clientY,x:dx,y:dy,id:e.pointerId};glass.setPointerCapture(e.pointerId);
};
glass.onpointermove=e=>{
 if(start){
  dx=start.x+(e.clientX-start.sx)*5/glass.clientWidth;dy=start.y+(e.clientY-start.sy)*3/glass.clientHeight;
  if(paused){x=dx;y=dy;frame()}
 }else if(!paused&&e.pointerType==='mouse'){
  const r=glass.getBoundingClientRect();
  dx=(e.clientX-r.left-r.width/2)*.9/r.width;dy=(e.clientY-r.top-r.height/2)*.65/r.height;
 }
};
glass.onpointercancel=()=>{start=null};
glass.onpointerup=e=>{
 if(!start)return;
 if(Math.hypot(e.clientX-start.sx,e.clientY-start.sy)<7)change((scene+1)%3,true);
 start=null;glass.blur();
};
glass.onpointerleave=()=>{if(!start&&!paused)dx=dy=0};
glass.onkeydown=e=>{if(['Enter',' ','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change((scene+(e.key==='ArrowLeft'?2:1))%3,true)}};
function init(){
 try{paint=studio(canvas);if(!paint)return fallback();canvas.hidden=false;glass.classList.add('live');resize()}catch(err){console.warn(err);fallback()}
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
canvas.addEventListener('webglcontextrestored',init);
window.addEventListener('resize',resize);
document.addEventListener('visibilitychange',playback);
if(reduce.addEventListener)reduce.addEventListener('change',()=>{paused=reduce.matches;playback()});
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible&&!paint&&!canvas.hidden)init();playback()}).observe(root);
else init();
playback();
})();
