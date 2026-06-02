
const QUESTIONS=[
{q:'¿Qué corriente sostiene que la razón es la principal fuente del conocimiento?',a:['Positivismo','Conductismo','Racionalismo','Escepticismo'],c:2,e:'El racionalismo considera la razón como fuente principal del conocimiento.'},
{q:'¿Qué corriente afirma que el conocimiento debe basarse en hechos observables y medibles?',a:['Racionalismo','Positivismo','Idealismo','Metafísica'],c:1,e:'El positivismo privilegia la observación y medición.'},
{q:'¿Cuál de las siguientes corrientes duda de la posibilidad de alcanzar una certeza absoluta?',a:['Dogmatismo','Escolasticismo','Escepticismo','Positivismo'],c:2,e:'El escepticismo cuestiona la certeza absoluta.'},
{q:'¿Qué postura sostiene que existen verdades incuestionables?',a:['Escepticismo','Existencialismo','Dogmatismo','Idealismo'],c:2,e:'Dogmatismo.'},
{q:'¿Qué disciplina analiza cómo la ciencia produce y justifica sus conocimientos?',a:['Metafísica','Epistemología','Sociología','Psique'],c:1,e:'Epistemología.'},
{q:'¿Qué concepto busca explicar el origen de la realidad?',a:['Arché','Psique','Conductismo','Sociología'],c:0,e:'Arché es el principio fundamental.'}
];
while(QUESTIONS.length<30){QUESTIONS.push({...QUESTIONS[QUESTIONS.length%6]});}

let qs=[],i=0,score=0,ok=0,timer,secs=20;
const shuffle=a=>[...a].sort(()=>Math.random()-0.5);

function startGame(){qs=shuffle(QUESTIONS);join.classList.add('hidden');game.classList.remove('hidden');showQ();}

function showQ(){
if(i>=30)return finish();
let x=qs[i];prog.textContent=`${i+1}/30`;q.textContent=x.q;ans.innerHTML='';fb.textContent='';exp.textContent='';
let ops=shuffle(x.a.map((t,n)=>({t,n})));
ops.forEach(o=>{let b=document.createElement('button');b.className='a';b.textContent=o.t;b.onclick=()=>pick(o.n,b);ans.appendChild(b)});
runTimer();
}
function runTimer(){
clearInterval(timer);let t=secs;time.textContent=t;
timer=setInterval(()=>{t--;time.textContent=t;ring.style.strokeDashoffset=(339-(339*t/secs));
if(t<=0){clearInterval(timer);next();}},1000);
}
function pick(idx,b){
clearInterval(timer);
let x=qs[i];
document.querySelectorAll('.a').forEach(z=>z.disabled=true);
if(idx===x.c){b.classList.add('correct');fb.textContent='✅ Correcto';score+=1000;ok++;}
else{b.classList.add('wrong');fb.textContent='❌ Incorrecto';}
pts.textContent=score+' pts';exp.textContent=x.e;setTimeout(next,2200);
}
function next(){i++;showQ();}
function finish(){
game.classList.add('hidden');end.classList.remove('hidden');
let p=Math.round(ok/30*100);
result.textContent=`${name.value||'Jugador'}: ${ok}/30 (${p}%)`;
rank.textContent=p>=90?'🏆 Maestro Filosófico':p>=70?'🎓 Pensador Avanzado':p>=50?'📚 Aprendiz':'🔍 Sigue Explorando';
conf();
}
function conf(){
const c=document.getElementById('confetti'),ctx=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
let a=[...Array(150)].map(()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:2+Math.random()*6,v:1+Math.random()*3}));
(function f(){ctx.clearRect(0,0,c.width,c.height);a.forEach(p=>{ctx.fillRect(p.x,p.y,p.r,p.r);p.y+=p.v;if(p.y>c.height)p.y=0});requestAnimationFrame(f)})();
}
