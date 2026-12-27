const grid=document.getElementById('gameGrid'),search=document.getElementById('search'),count=document.getElementById('resultCount'),empty=document.getElementById('empty');
let category='All';
const palettes=['#ffdfdf','#dff4ff','#e8e2ff','#fff0cc','#dff7e8','#ffe3f3','#e5edff','#fce5d5'];
function render(){
 let list=GAMES.filter(g=>(category==='All'||g.category===category)&&g.title.toLowerCase().includes(search.value.toLowerCase()));
 if(document.getElementById('sort').value==='az')list.sort((a,b)=>a.title.localeCompare(b.title));
 count.textContent=`${list.length} games to play`;
 grid.innerHTML=list.map(g=>`<article class="game-card" tabindex="0" role="link" data-id="${g.id}">
 <div class="cover" style="background:${palettes[g.id%palettes.length]}">${g.emoji}<span class="play-bubble">▶ PLAY</span></div>
 <div class="card-info"><h3>${g.title}</h3><div class="card-meta"><span>${g.category}</span><span>★ ${(4.2+(g.id%8)/10).toFixed(1)}</span></div></div></article>`).join('');
 empty.classList.toggle('hidden',list.length!==0);
}
function setCategory(c){category=c;document.querySelectorAll('[data-category]').forEach(b=>b.classList.toggle('active',b.classList.contains('category')&&b.dataset.category===c));document.querySelectorAll('.chip').forEach(b=>b.classList.toggle('selected',b.dataset.category===c));render();}
document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>setCategory(b.dataset.category)));
grid.addEventListener('click',e=>{const card=e.target.closest('.game-card');if(card)location.href=`game.html?id=${card.dataset.id}`});
grid.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('game-card'))location.href=`game.html?id=${e.target.dataset.id}`});
search.addEventListener('input',render);document.getElementById('sort').addEventListener('change',render);
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
render();
