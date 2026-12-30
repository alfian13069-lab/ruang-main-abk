document.head.insertAdjacentHTML('beforeend',`<style>
*{box-sizing:border-box;user-select:none;-webkit-user-select:none;touch-action:manipulation}
body{margin:0;min-height:100dvh;display:flex;flex-direction:column;align-items:center;gap:12px;padding:10px 10px calc(16px + env(safe-area-inset-bottom));font-family:Fredoka,Nunito,system-ui,sans-serif;text-align:center;color:#fff;background:var(--bg,linear-gradient(#24146b,#0b0a24)) fixed}
nav{width:100%;max-width:560px;display:flex;justify-content:space-between;align-items:center;font-size:20px}
button,nav a{font:700 22px inherit;font-family:inherit;border:0;border-radius:18px;padding:12px 18px;background:#fff;color:#1e1b4b;box-shadow:0 5px 0 #0005;text-decoration:none}
button:active{transform:translateY(3px);box-shadow:0 2px 0 #0005}
h2{margin:0;font-size:22px;text-shadow:0 2px 4px #0008}
.row{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;max-width:560px}
.big{font-size:44px;min-width:90px;min-height:80px}
.pop{animation:pop .5s}@keyframes pop{50%{transform:scale(1.15) rotate(4deg)}}
#start{position:fixed;inset:0;background:#0b0a24ee;display:grid;place-content:center;z-index:9}
</style>`);
let kalimat='';
function ucap(t){kalimat=t;if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';u.rate=.85;u.pitch=1.15;speechSynthesis.speak(u)}
function tanya(t){document.querySelector('h2').textContent=t;ucap(t)}
const el=id=>document.getElementById(id);
const acak=a=>a[Math.random()*a.length|0];
function pop(e){e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
let bintang=0;
function hebat(lanjut){el('skor').textContent='⭐ '+(++bintang);ucap(acak(['Hebat!','Pintar sekali!','Kamu bisa!','Bagus!']));setTimeout(lanjut,1800)}
function mulai(judul,fn){
document.body.insertAdjacentHTML('afterbegin',`<nav><a href="index.html">⬅</a><b>${judul}</b><span id="skor">⭐ 0</span><button onclick="ucap(kalimat)">🔊</button></nav><h2></h2>`);
document.body.insertAdjacentHTML('beforeend','<div id="start"><button class="big">▶ MULAI</button></div>');
el('start').onclick=()=>{el('start').remove();fn()};
}
