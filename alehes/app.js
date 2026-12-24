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
function choose(i){
  if(cat===10||i===10){try{history.replaceState(null,'',location.href.split('#')[0]+(i===10?'#'+sku:''))}catch(err){}}
  selected=0;cat=i;input.value='';form.hidden=true;$('#openSearch').hidden=false;
  draw();window.scrollTo(0,0);nav.querySelector('[aria-pressed=true]').scrollIntoView({behavior:'instant',block:'nearest',inline:'nearest'});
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
 else if(!key)choose(0);
});
