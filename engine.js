const params=new URLSearchParams(location.search),game=GAMES.find(g=>g.id===Number(params.get('id')))||GAMES[0];
const canvas=document.getElementById('board'),ctx=canvas.getContext('2d'),overlay=document.getElementById('overlay'),scoreEl=document.getElementById('score');
document.title=game.title+' — UltimateGame.com';document.getElementById('gameTitle').textContent=game.title;document.getElementById('gameCategory').textContent=game.category+' · Free browser game';document.getElementById('overlayEmoji').textContent=game.emoji;
const descriptions={snake:'Collect glowing dots. Avoid the walls and your own tail. Use arrow keys.',memory:'Flip two cards at a time and find matching pairs. Use your mouse or tap.',dodge:'Move left and right to dodge falling obstacles. Survive as long as you can.',pong:'Move your paddle with the mouse or arrow keys. Bounce the ball past your opponent.',breakout:'Move the paddle and break every colourful brick. Do not let the ball fall.',catch:'Move the basket left and right to catch falling stars. Avoid missing them.'};
document.getElementById('instructions').textContent=descriptions[game.type];
document.getElementById('controlText').textContent=game.type==='memory'?'Tap or click two cards to match them.':'Arrow keys / WASD, or use the touch buttons. Mouse also works for paddle games.';
let running=false,raf=0,score=0,keys={},state={};
const W=800,H=450;
function setScore(n){score=n;scoreEl.textContent='Score: '+score;}
function rand(a,b){return Math.random()*(b-a)+a;}
function start(){cancelAnimationFrame(raf);running=true;overlay.classList.add('hide');setScore(0);keys={};init();loop();}
function end(){running=false;overlay.classList.remove('hide');document.getElementById('overlayTitle').textContent='Game over!';document.getElementById('instructions').textContent='Your score: '+score+'. Try again and beat it!';document.getElementById('start').textContent='↻ Play again';}
document.getElementById('start').onclick=start;document.getElementById('restart').onclick=start;
addEventListener('keydown',e=>{keys[e.key]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();});
addEventListener('keyup',e=>keys[e.key]=false);
canvas.addEventListener('mousemove',e=>{const r=canvas.getBoundingClientRect();state.mouseX=(e.clientX-r.left)*W/r.width;state.mouseY=(e.clientY-r.top)*H/r.height;});
canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect();state.mouseX=(e.clientX-r.left)*W/r.width;state.mouseY=(e.clientY-r.top)*H/r.height;if(game.type==='memory')memoryClick(state.mouseX,state.mouseY);});
document.querySelectorAll('[data-key]').forEach(b=>{const k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false));});
function text(t,x,y,size=20,color='#fff',align='center'){ctx.fillStyle=color;ctx.font=`900 ${size}px Nunito,Arial`;ctx.textAlign=align;ctx.fillText(t,x,y);}
function round(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();}
function init(){
 state={};
 if(game.type==='snake'){state.snake=[{x:10,y:10},{x:9,y:10},{x:8,y:10}];state.dir={x:1,y:0};state.food={x:16,y:10};state.tick=0;}
 if(game.type==='memory'){state.cards=Array.from({length:16},(_,i)=>({v:Math.floor(i/2),open:false,done:false})).sort(()=>Math.random()-.5);state.first=-1;state.lock=false;state.turns=0;state.wait=0;}
 if(game.type==='dodge'||game.type==='catch'){state.player={x:W/2,y:H-55,w:58,h:22};state.items=[];state.tick=0;}
 if(game.type==='pong'){state.ball={x:W/2,y:H/2,vx:4,vy:3,r:10};state.paddle=H/2;state.ai=H/2;}
 if(game.type==='breakout'){state.ball={x:W/2,y:H-80,vx:4,vy:-4,r:9};state.paddle=W/2;state.bricks=[];for(let y=0;y<5;y++)for(let x=0;x<10;x++)state.bricks.push({x:45+x*72,y:45+y*27,alive:true,color:['#ff647c','#ffca55','#5fe0c0','#6ca7ff','#ba83ff'][y]});}
}
function bg(){ctx.fillStyle='#101a35';ctx.fillRect(0,0,W,H);for(let i=0;i<35;i++){ctx.fillStyle='#ffffff18';ctx.fillRect((i*137)%W,(i*71)%H,2,2);}}
function loop(){if(!running)return;update();draw();raf=requestAnimationFrame(loop);}
function update(){
 const left=keys.ArrowLeft||keys.a,right=keys.ArrowRight||keys.d,up=keys.ArrowUp||keys.w,down=keys.ArrowDown||keys.s;
 if(game.type==='snake'){if(++state.tick%8===0){if(left&&state.dir.x!==1)state.dir={x:-1,y:0};if(right&&state.dir.x!==-1)state.dir={x:1,y:0};if(up&&state.dir.y!==1)state.dir={x:0,y:-1};if(down&&state.dir.y!==-1)state.dir={x:0,y:1};let h={x:state.snake[0].x+state.dir.x,y:state.snake[0].y+state.dir.y};if(h.x<0||h.x>=25||h.y<0||h.y>=14||state.snake.some(p=>p.x===h.x&&p.y===h.y)){end();return;}state.snake.unshift(h);if(h.x===state.food.x&&h.y===state.food.y){setScore(score+10);state.food={x:Math.floor(rand(0,25)),y:Math.floor(rand(0,14))};}else state.snake.pop();}}
 if(game.type==='dodge'||game.type==='catch'){let p=state.player;p.x+=((right?1:0)-(left?1:0))*7;p.x=Math.max(20,Math.min(W-20,p.x));if(++state.tick%35===0)state.items.push({x:rand(25,W-25),y:-20,r:game.type==='catch'?13:rand(16,28),v:rand(3,6)});state.items.forEach(o=>o.y+=o.v);state.items=state.items.filter(o=>{if(Math.abs(o.x-p.x)<o.r+22&&Math.abs(o.y-p.y)<o.r+15){if(game.type==='catch'){setScore(score+10);return false;}end();}if(o.y>H+20&&game.type==='catch')setScore(score+1);return o.y<H+30;});}
 if(game.type==='pong'){let b=state.ball;state.paddle=state.mouseY||state.paddle;state.paddle+=((down?1:0)-(up?1:0))*6;state.paddle=Math.max(55,Math.min(H-55,state.paddle));state.ai+=(b.y-state.ai)*.055;b.x+=b.vx;b.y+=b.vy;if(b.y<10||b.y>H-10)b.vy*=-1;if(b.x<45&&Math.abs(b.y-state.paddle)<65){b.vx=Math.abs(b.vx)*1.05;setScore(score+1);}if(b.x>W-45&&Math.abs(b.y-state.ai)<65)b.vx=-Math.abs(b.vx);if(b.x<0||b.x>W){if(b.x<0)end();else{setScore(score+5);b.x=W/2;b.y=H/2;b.vx=-4;}}}
 if(game.type==='breakout'){let b=state.ball;b.x+=b.vx;b.y+=b.vy;if(b.x<10||b.x>W-10)b.vx*=-1;if(b.y<10)b.vy*=-1;state.paddle=state.mouseX||state.paddle;state.paddle+=((right?1:0)-(left?1:0))*7;state.paddle=Math.max(50,Math.min(W-50,state.paddle));if(b.y>H-45&&b.y<H-25&&Math.abs(b.x-state.paddle)<65)b.vy=-Math.abs(b.vy);if(b.y>H+10){end();return;}for(let br of state.bricks)if(br.alive&&b.x>br.x&&b.x<br.x+65&&b.y>br.y&&b.y<br.y+18){br.alive=false;b.vy*=-1;setScore(score+10);break;}if(state.bricks.every(br=>!br.alive)){end();document.getElementById('overlayTitle').textContent='You win!';}}
}
function draw(){
 bg();
 if(game.type==='snake'){for(let p of state.snake)round(p.x*32+2,p.y*32+2,27,27,7,'#54e5a2');text('●',state.food.x*32+16,state.food.y*32+23,25,'#ffcf4a');}
 if(game.type==='memory'){text('Find all 8 matching pairs',W/2,28,18,'#cbd5ff');state.cards.forEach((c,i)=>{let x=145+(i%4)*132,y=55+Math.floor(i/4)*91;round(x,y,110,75,12,c.done?'#276c68':c.open?'#fff':'#5869d9');text(c.done?'✓':c.open?['🍓','🚀','🐱','⭐','🍕','⚽','🎈','💎'][c.v]:'?',x+55,y+49,30,c.open?'#29344c':'#fff');});}
 if(game.type==='dodge'||game.type==='catch'){round(state.player.x-30,state.player.y-12,60,24,10,game.type==='catch'?'#ffcf4a':'#67d8ff');text(game.type==='catch'?'🧺':'🚀',state.player.x,state.player.y+5,24);state.items.forEach(o=>text(game.type==='catch'?'⭐':'☄️',o.x,o.y+9,o.r*1.7));}
 if(game.type==='pong'){round(25,state.paddle-48,15,96,8,'#ffcf4a');round(W-40,state.ai-48,15,96,8,'#8b83ff');ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(state.ball.x,state.ball.y,state.ball.r,0,Math.PI*2);ctx.fill();}
 if(game.type==='breakout'){state.bricks.forEach(b=>{if(b.alive)round(b.x,b.y,65,17,5,b.color)});round(state.paddle-55,H-35,110,13,8,'#ffcf4a');ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(state.ball.x,state.ball.y,state.ball.r,0,Math.PI*2);ctx.fill();}
}
function memoryClick(x,y){if(!running||game.type!=='memory'||state.lock)return;let col=Math.floor((x-145)/132),row=Math.floor((y-55)/91),i=row*4+col;if(col<0||col>3||row<0||row>3||i<0||i>15)return;let c=state.cards[i];if(c.open||c.done)return;c.open=true;if(state.first<0){state.first=i;return;}state.turns++;let a=state.cards[state.first];if(a.v===c.v){a.done=c.done=true;setScore(score+20);state.first=-1;if(state.cards.every(v=>v.done)){end();document.getElementById('overlayTitle').textContent='Perfect match!';}}else{state.lock=true;setTimeout(()=>{a.open=false;c.open=false;state.first=-1;state.lock=false;},700);}}
