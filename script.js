

/* ACTIVAR TODO */

document.addEventListener("click",()=>{

document.body.classList.add("escena-activa");

document.getElementById("musica").play().catch(()=>{});

document.getElementById("texto").classList.add("mostrar");

setTimeout(lanzarCometa,1500);
setTimeout(lluviaMeteoros,9000);

});

/* CORAZONES */

setInterval(()=>{
let c=document.createElement("div");
c.className="corazon";
c.innerHTML=["💜","💕","❤️","♡"][Math.floor(Math.random()*4)];
c.style.left=Math.random()*100+"vw";
document.body.appendChild(c);
setTimeout(()=>c.remove(),12000);
},500);

/* COMETA ANIME */

function lanzarCometa(){

let cometa=document.createElement("div");
cometa.className="cometa";

let cola=document.createElement("div");
cola.className="cola";

cometa.appendChild(cola);
document.body.appendChild(cometa);

let t=0;

function animar(){

t+=0.0025;

let x=window.innerWidth*t;
let y=window.innerHeight*(0.3+Math.sin(t*3)*0.18);

cometa.style.left=x+"px";
cometa.style.top=y+"px";

cola.style.transform=
`translate(-100%,-50%) rotate(${Math.sin(t*3)*12}deg)`;

/* partículas */

if(Math.random()>0.6){

let p=document.createElement("div");
p.className="particula";

p.style.left=(x-30)+"px";
p.style.top=(y+Math.random()*20-10)+"px";

document.body.appendChild(p);

p.animate([
{transform:"translate(0,0)",opacity:1},
{transform:`translate(${Math.random()*-200}px,${Math.random()*120}px)`,opacity:0}
],{duration:2000});

setTimeout(()=>p.remove(),2000);
}

if(t<1.2){
requestAnimationFrame(animar);
}else{
cometa.remove();
}

}

animar();

}

/* LLUVIA METEOROS */

function lluviaMeteoros(){

let lluvia=setInterval(()=>{

let m=document.createElement("div");
m.className="meteoro";

let x=Math.random()*window.innerWidth;

m.style.left=x+"px";
m.style.top="-50px";

document.body.appendChild(m);

m.animate([
{transform:"translate(0,0)"},
{transform:`translate(${Math.random()*300-150}px,${window.innerHeight+200}px)`}
],{duration:2000});

setTimeout(()=>m.remove(),2000);

},400);

setTimeout(()=>clearInterval(lluvia),60000);

}




