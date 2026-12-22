const $=id=>document.getElementById(id), KEY="codementor2";
const MODES={sin:"Sin IA",soc:"Con IA"};
const fresh=()=>({mode:null,id:"P"+Math.floor(1000+Math.random()*9000),S:{}});
let D;try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}
D=D||fresh();
let k,s,away=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const start=()=>R[$("ex").value][$("lang").value][0];
const DIFS={f:"Fácil",m:"Media",d:"Difícil"};
const LANGS={py:"Python",java:"Java",js:"JavaScript",php:"PHP",dart:"Dart",html:"HTML"};
$("lang").textContent="";
for(const[v,n]of Object.entries(LANGS))$("lang").add(new Option(n,v));
function fill(){$("ex").textContent="";R.forEach((r,i)=>{if(r[$("lang").value]&&(!$("dif").value||r.dif===$("dif").value))$("ex").add(new Option(r.t+" ("+DIFS[r.dif]+")",i))})}
fill();
function open_(){
  $("consent").hidden=true;$("app").hidden=false;
  $("mode").textContent=D.id+" · Modo: "+MODES[D.mode];load();
}
function load(){
  $("view").hidden=true;$("out").textContent="";
  k=$("lang").value+"-"+$("ex").value;
  s=D.S[k]||(D.S[k]={code:start(),last:null,n:0,seg:0,typed:0,pasted:0,exits:0,out:0,fs:0,checks:0,first:null,warn:null,cc:null});
  const dif=R[$("ex").value].dif;$("badge").textContent=DIFS[dif];$("badge").className="badge "+dif;
  $("desc").textContent=R[$("ex").value].d;$("code").value=s.code;
  $("quality").textContent=$("msg").textContent=$("warn").textContent="";draw();
}
function draw(){
  const r=R[$("ex").value], sol=r[$("lang").value][1], names=["Pista","Pregunta guía","Explicación","Solución"];
  $("rule").textContent={sin:"Trabajas sin IA. Si te trabas, intenta algo primero y luego puedes ver la solución.",soc:"Modifica tu código antes de pedir el siguiente nivel."}[D.mode];
  $("hints").textContent="";
  const show=(t,x)=>{const d=document.createElement("div");d.className="hint";d.textContent=t+":\n"+x;$("hints").append(d)};
  if(D.mode==="soc")for(let i=0;i<s.n;i++)show(names[i],s.ia?.[i]||(i<3?r.h[i]:sol));
  if(D.mode==="sin"&&s.sol)show("Solución",sol);
  $("giveup").hidden=D.mode!=="sin"||!!s.sol;
  $("help").hidden=D.mode==="sin";
  $("help").disabled=s.n>=4;
  $("help").textContent=s.n>=4?"Sin más niveles":"Pedir "+names[s.n].toLowerCase();
  stats();
  if(typeof decorar==="function")decorar();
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
  if($("lang").value==="html"){
    const h=s.code.replace(/<!--[\s\S]*?-->/g,"");
    for(const t of["h1","p","ul","li","a","div","table","tr","th","td","form","label","button"]){
      const o=(h.match(new RegExp("<"+t+"(\\s[^>]*)?>","gi"))||[]).length, z=(h.match(new RegExp("</"+t+">","gi"))||[]).length;
      if(o!==z)w.push("Revisa el cierre de <"+t+">.");
    }
    return{cc:1,w};
  }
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
$("help").onclick=async()=>{
  {
    const now=s.code.replace(/\s/g,"");
    if(now===(s.last??start().replace(/\s/g,""))){$("msg").textContent="Primero intenta algo en tu código.";return}
    s.last=now;
    const cur=s, lvl=s.n+1;
    $("help").disabled=true;$("msg").textContent="El tutor está pensando…";
    let texto=null;
    try{
      const res=await fetch("/api/tutor",{method:"POST",headers:{"content-type":"application/json"},
        body:JSON.stringify({reto:R[$("ex").value].d,lenguaje:LANGS[$("lang").value],codigo:cur.code,nivel:lvl})});
      if(res.ok)texto=(await res.json()).texto;
    }catch(e){}
    (cur.ia=cur.ia||[])[lvl-1]=texto;cur.n=lvl;
    if(cur!==s){save();return}
    $("msg").textContent=texto?"":"IA no disponible: se muestra la pista fija.";
    draw();return;
  }
  $("msg").textContent="";draw();
};
$("giveup").onclick=()=>{
  if(s.code.replace(/\s/g,"")===start().replace(/\s/g,"")){$("msg").textContent="Primero intenta algo en tu código.";return}
  if(!confirm("¿Seguro que quieres ver la solución? Quedará registrado."))return;
  s.sol=1;$("msg").textContent="";draw();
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
const title=key=>{const[l,i]=key.split("-");return[LANGS[l],R[i].t,DIFS[R[i].dif]]};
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
$("lang").onchange=()=>{fill();load()};$("ex").onchange=load;$("dif").onchange=()=>{fill();load()};
$("reset").onclick=()=>{s.code=start();$("code").value=s.code;save()};
$("csv").onclick=()=>{
  const rows=["participante,modo,lenguaje,reto,dificultad,segundos,nivel_ayuda,escritos,pegados,salidas,segundos_fuera,salidas_pantalla,revisiones,advertencias_inicio,advertencias_fin,complejidad,vio_solucion,resuelto,comprobaciones"];
  for(const[key,v]of Object.entries(D.S))rows.push([D.id,D.mode,...title(key),v.seg,v.n,v.typed,v.pasted,v.exits,v.out,v.fs,v.checks,v.first??"",v.warn??"",v.cc??"",v.sol||0,v.ok||0,v.tries||0].join(","));
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+rows.join("\n")],{type:"text/csv"}));a.download=D.id+".csv";a.click();
};
$("wipe").onclick=()=>{if(confirm("¿Borrar todos los datos de esta sesión?")){D=fresh();save();location.reload()}};
const elegido=()=>document.querySelector("input[name=modo]:checked")?.value;
const listoParaEmpezar=()=>$("start").disabled=!($("ok").checked&&elegido());
$("ok").onchange=listoParaEmpezar;
document.querySelectorAll("input[name=modo]").forEach(x=>x.onchange=listoParaEmpezar);
$("start").onclick=()=>{D.mode=elegido();save();open_()};
if(MODES[D.mode])open_();
// Ejecutar Python (Pyodide en un worker, con límite de tiempo)
const WK=`importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");
const listo=loadPyodide();
onmessage=async e=>{const py=await listo;let out="";py.setStdout({batched:t=>out+=t+"\\n"});py.setStderr({batched:t=>out+=t+"\\n"});
postMessage({go:1});
try{await py.runPythonAsync(e.data,{globals:py.toPy({})})}catch(err){const i=err.message.indexOf('File "<exec>"');out+=i<0?err.message:err.message.slice(i)}
postMessage({out:out||"(sin salida: usa print para ver resultados)"})}`;
let w,timer;
$("run").onclick=()=>{
  const l=$("lang").value;
  $("view").hidden=l!=="html";$("out").textContent="";
  if(l==="html"){$("view").srcdoc=s.code;return}
  if(l!=="py"&&l!=="js"){$("out").textContent=LANGS[l]+" no se ejecuta aquí. Cópialo en onecompiler.com"+(l==="dart"?" o dartpad.dev":"")+".";return}
  if(l==="js"){
    const src="onmessage=e=>{let o='';console.log=(...a)=>o+=a.join(' ')+'\\n';try{new Function(e.data)()}catch(x){o+=x.message}postMessage(o||'(sin salida: usa console.log)')}";
    const j=new Worker(URL.createObjectURL(new Blob([src],{type:"text/javascript"})));
    const t=setTimeout(()=>{j.terminate();$("out").textContent="Se detuvo: tardó más de 5 s."},5000);
    j.onmessage=e=>{clearTimeout(t);j.terminate();$("out").textContent=e.data};
    j.postMessage(s.code);return;
  }
  w=w||new Worker(URL.createObjectURL(new Blob([WK],{type:"text/javascript"})));
  $("run").disabled=true;$("out").textContent="Cargando Python…";
  const fin=t=>{clearTimeout(timer);$("out").textContent=t;$("run").disabled=false};
  const stop=t=>{w.terminate();w=null;fin(t)};
  w.onmessage=e=>{if(e.data.go){timer=setTimeout(()=>stop("Se detuvo: tardó más de 5 s."),5000)}else fin(e.data.out)};
  w.onerror=()=>stop("No se pudo cargar Python. Revisa tu conexión.");
  w.postMessage(s.code);
};
