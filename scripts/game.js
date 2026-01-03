const canvas=document.getElementById('gameCanvas');
const ctx=canvas.getContext('2d');
const rollBtn=document.getElementById('rollBtn');
const resetBtn=document.getElementById('resetBtn');
const diceSpan=document.getElementById('dice');
const turnSpan=document.getElementById('turn');

const size=50;
const path=[];
for(let i=0;i<13;i++)path.push({x:50+i*size,y:50});
for(let i=1;i<13;i++)path.push({x:50+12*size,y:50+i*size});
for(let i=11;i>=0;i--)path.push({x:50+i*size,y:50+12*size});
for(let i=11;i>0;i--)path.push({x:50,y:50+i*size});

const safe=[0,8,13,21,26,34,39,47];

const players=[
{name:'Red',color:'red',start:0,pos:0,steps:0,ai:false},
{name:'Green',color:'green',start:13,pos:13,steps:0,ai:true},
{name:'Yellow',color:'gold',start:26,pos:26,steps:0,ai:true},
{name:'Blue',color:'blue',start:39,pos:39,steps:0,ai:true},
];

let current=0,dice=0,anim=false,gameOver=false;

function draw(){
ctx.clearRect(0,0,600,600);
path.forEach((p,i)=>{
ctx.strokeStyle=safe.includes(i)?'#00aa88':'#ccc';
ctx.strokeRect(p.x,p.y,size,size);
});
players.forEach(p=>{
const pos=path[p.pos];
ctx.beginPath();
ctx.arc(pos.x+25,pos.y+25,14,0,Math.PI*2);
ctx.fillStyle=p.color;
ctx.fill();
});
}

function rollDice(){
if(anim||gameOver)return;
dice=Math.floor(Math.random()*6)+1;
diceSpan.textContent=dice;
move();
}

function move(){
anim=true;
let steps=dice;
const pl=players[current];
const step=()=>{
if(steps<=0){
checkCapture();
checkWin(pl);
nextTurn();
anim=false;
draw();
return;
}
pl.pos=(pl.pos+1)%path.length;
pl.steps++;
steps--;
draw();
setTimeout(step,120);
};
step();
}

function checkCapture(){
const atk=players[current];
players.forEach((p,i)=>{
if(i!==current && p.pos===atk.pos && !safe.includes(p.pos)){
p.pos=p.start;
p.steps=0;
}
});
}

function checkWin(p){
if(p.steps>=56){
gameOver=true;
alert(p.name+" WINS! 🎉");
}
}

function nextTurn(){
current=(current+1)%players.length;
turnSpan.textContent=players[current].name+"'s turn";
if(players[current].ai){
setTimeout(rollDice,800);
}
}

function reset(){
players.forEach(p=>{p.pos=p.start;p.steps=0});
current=0;gameOver=false;
diceSpan.textContent='-';
turnSpan.textContent=players[0].name+"'s turn";
draw();
}

rollBtn.onclick=rollDice;
resetBtn.onclick=reset;
reset();
