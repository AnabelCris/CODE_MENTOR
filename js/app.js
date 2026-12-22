const $=id=>document.getElementById(id), KEY="codementor2";
const MODES={sin:"Sin IA",libre:"IA libre (simulada)",soc:"IA socrática (simulada)"};
const fresh=()=>({mode:null,id:"P"+Math.floor(1000+Math.random()*9000),S:{}});
let D;try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}
D=D||fresh();
let k,s,away=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const start=()=>R[$("ex").value][$("lang").value][0];
R.forEach((r,i)=>$("ex").add(new Option(r.t,i)));
function open_(){
  $("consent").hidden=true;$("app").hidden=false;
  $("mode").textContent=D.id+" · Modo: "+MODES[D.mode];load();
}
function load(){
  k=$("lang").value+"-"+$("ex").value;
  s=D.S[k]||(D.S[k]={code:start(),last:null,n:0,seg:0,typed:0,pasted:0,exits:0,out:0,fs:0,checks:0,first:null,warn:null,cc:null});
  $("desc").textContent=R[$("ex").value].d;$("code").value=s.code;
  $("quality").textContent=$("msg").textContent=$("warn").textContent="";draw();
}
function draw(){
  const r=R[$("ex").value], sol=r[$("lang").value][1], names=["Pista","Pregunta guía","Explicación","Solución"];
  $("rule").textContent={sin:"En este modo trabajas sin ayuda.",libre:"Puedes ver la solución cuando quieras.",soc:"Modifica tu código antes de pedir el siguiente nivel."}[D.mode];
  $("hints").textContent="";
  const show=(t,x)=>{const d=document.createElement("div");d.className="hint";d.textContent=t+":\n"+x;$("hints").append(d)};
  if(D.mode==="soc")for(let i=0;i<s.n;i++)show(names[i],i<3?r.h[i]:sol);
  if(D.mode==="libre"&&s.n)show("Solución",sol);
  $("help").hidden=D.mode==="sin";
  $("help").disabled=s.n>=4;
  $("help").textContent=s.n>=4?"Sin más niveles":D.mode==="libre"?"Ver solución":"Pedir "+names[s.n].toLowerCase();
  stats();
}
const own=v=>v.typed+v.pasted?Math.round(v.typed*100/(v.typed+v.pasted)):0;
function stats(){
  $("stats").textContent=`Tiempo ${Math.floor(s.seg/60)}:${String(s.seg%60).padStart(2,"0")} · Ayuda ${s.n}/4 · Escrito por ti ${own(s)} % · Salidas ${s.exits} (${s.out} s) · Salidas de pantalla completa ${s.fs}`;
  save();
}
function analyze(){
  const py=$("lang").value==="py";
  const c=s.code.replace(py?/#.*$/gm:/\/\/.*$|\/\*[\s\S]*?\*\//gm,"");
  const cc=1+(c.match(py?/\b(if|elif|for|while|and|or|except)\b/g:/\b(if|for|while|case|catch)\b|&&|\|\|/g)||[]).length;
  const w=[], n=x=>c.split(x).length-1;
  if(!/\breturn\b/.test(c))w.push("Falta return.");
  if(n("(")!==n(")"))w.push("Paréntesis sin cerrar.");
  if(n("[")!==n("]"))w.push("Corchetes sin cerrar.");
  if(!py&&n("{")!==n("}"))w.push("Llaves sin cerrar.");
  if(c.split("\n").some(x=>x.length>79))w.push("Hay líneas muy largas.");
  return{cc,w};
}
$("check").onclick=()=>{
  const a=analyze();s.checks++;s.cc=a.cc;s.warn=a.w.length;if(s.first===null)s.first=a.w.length;
  $("quality").textContent=`Complejidad aproximada ${a.cc}. ${a.w.join(" ")||"Sin advertencias básicas."} No comprueba si el resultado es correcto.`;save();
};
$("help").onclick=()=>{
  if(D.mode==="libre")s.n=4;
  else{
    const now=s.code.replace(/\s/g,"");
    if(now===(s.last??start().replace(/\s/g,""))){$("msg").textContent="Primero intenta algo en tu código.";return}
    s.last=now;s.n++;
  }
  $("msg").textContent="";draw();
};
$("code").oninput=e=>{
  s.code=e.target.value;
  if(e.inputType==="insertText"||e.inputType==="insertLineBreak")s.typed+=e.data?e.data.length:1;
  stats();
};
$("code").onpaste=e=>{
  const n=e.clipboardData.getData("text").length;s.pasted+=n;
  if(n>80)$("warn").textContent="Se registró un pegado grande ("+n+" caracteres).";
  stats();
};
$("code").oncontextmenu=e=>e.preventDefault();
$("code").onkeydown=e=>{if(e.key==="Tab"&&!e.shiftKey){e.preventDefault();document.execCommand("insertText",false,"    ")}};
const leave=()=>{if(s&&!away){away=Date.now();s.exits++;save()}};
const back=()=>{if(away){const t=Math.round((Date.now()-away)/1000);s.out+=t;away=0;$("warn").textContent="Saliste de la página durante "+t+" s; quedó registrado.";stats()}};
onblur=leave;onfocus=back;
document.onvisibilitychange=()=>document.hidden?leave():back();
document.onfullscreenchange=()=>{if(!document.fullscreenElement&&s){s.fs++;$("warn").textContent="Saliste de pantalla completa; quedó registrado.";stats()}};
$("full").onclick=()=>document.documentElement.requestFullscreen?.();
setInterval(()=>{if(s&&!away&&!$("work").hidden){s.seg++;stats()}},1000);
const title=key=>{const[l,i]=key.split("-");return[l==="py"?"Python":"Java",R[i].t]};
function panel(){
  $("charts").textContent="";
  for(const[name,f]of[["Tiempo (s)",v=>v.seg],["Nivel de ayuda",v=>v.n],["% escrito por ti",own],["Salidas de pestaña",v=>v.exits],["Complejidad",v=>v.cc||0]]){
    const h=document.createElement("h3");h.textContent=name;$("charts").append(h);
    const max=Math.max(1,...Object.values(D.S).map(f));
    for(const[key,v]of Object.entries(D.S)){
      const d=document.createElement("div");d.className="bar";
      d.innerHTML=`<span>${title(key).join(" · ")}</span><i style="width:${f(v)/max*45}%"></i><b>${f(v)}</b>`;$("charts").append(d);
    }
  }
}
const tab=p=>{$("panel").hidden=!p;$("work").hidden=p;if(p)panel()};
$("tabW").onclick=()=>tab(false);$("tabP").onclick=()=>tab(true);
$("lang").onchange=$("ex").onchange=load;
$("reset").onclick=()=>{s.code=start();$("code").value=s.code;save()};
$("csv").onclick=()=>{
  const rows=["participante,modo,lenguaje,reto,segundos,nivel_ayuda,escritos,pegados,salidas,segundos_fuera,salidas_pantalla,revisiones,advertencias_inicio,advertencias_fin,complejidad"];
  for(const[key,v]of Object.entries(D.S))rows.push([D.id,D.mode,...title(key),v.seg,v.n,v.typed,v.pasted,v.exits,v.out,v.fs,v.checks,v.first??"",v.warn??"",v.cc??""].join(","));
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+rows.join("\n")],{type:"text/csv"}));a.download=D.id+".csv";a.click();
};
$("wipe").onclick=()=>{if(confirm("¿Borrar todos los datos de esta sesión?")){D=fresh();save();location.reload()}};
$("ok").onchange=e=>$("start").disabled=!e.target.checked;
$("start").onclick=()=>{D.mode=Object.keys(MODES)[Math.floor(Math.random()*3)];save();open_()};
if(D.mode)open_();
