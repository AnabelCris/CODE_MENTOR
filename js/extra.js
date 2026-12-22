// Comprobación automática, progreso y ayudas del editor
const PRUEBAS={
0:["suma_pares","sumaPares",[[[[1,2,3,4]],6],[[[]],0],[[[1,3]],0],[[[-2,5,8]],6]]],
1:["contar_vocales","contarVocales",[[["Hola"],2],[["AEIOU"],5],[["xyz"],0],[[""],0]]],
2:["mayor","mayor",[[[[1,9,3]],9],[[[-5,-2,-8]],-2],[[[7]],7]]],
3:["factorial","factorial",[[[0],1],[[1],1],[[5],120],[[10],3628800]]],
4:["es_palindromo","esPalindromo",[[["oso"],true],[["casa"],false],[["a"],true],[["reconocer"],true]]],
7:["es_primo","esPrimo",[[[1],false],[[2],true],[[9],false],[[13],true]]],
8:["segundo_mayor","segundoMayor",[[[[5,9,9,3]],5],[[[1,2]],1],[[[-4,-1,-9]],-4]]],
9:["buscar","buscar",[[[[1,3,5,7],7],3],[[[1,3,5,7],1],0],[[[1,3],2],-1],[[[],5],-1]]],
10:["balanceado","balanceado",[[["([]{})"],true],[["(]"],false],[["(("],false],[[")"],false]]]};
// HTML: [selector, mínimo de elementos]
const HTMLP={5:[["h1",1],["p",1]],6:[["li",3],["a[href]",1]],11:[["table",1],["th",2],["tr",3],["td",4]],
12:[["form",1],["label[for]",2],["input[required]",2],["input[type=email]",1],["button",1]]};
const caja=$("tests");
let visto="";
function numeros(){$("nums").textContent=$("code").value.split("\n").map((_,i)=>i+1).join("\n");$("nums").scrollTop=$("code").scrollTop}
function decorar(){
  numeros();
  const l=$("lang").value;
  for(const o of $("ex").options){const ok=D.S[l+"-"+o.value]?.ok;o.text=(ok?"✓ ":"")+o.text.replace(/^✓ /,"")}
  const total=R.filter(r=>r[l]).length, hechos=Object.entries(D.S).filter(([key,v])=>key.startsWith(l+"-")&&v.ok).length;
  $("prog").textContent=`${LANGS[l]}: ${hechos} de ${total} retos resueltos`;$("barra").max=total;$("barra").value=hechos;
  $("test").hidden=!(l==="html"||l==="py"||l==="js");
  if(visto!==k){visto=k;caja.textContent=l==="java"||l==="php"||l==="dart"?"La comprobación automática está disponible en Python, JavaScript y HTML.":""}
}
function resultado(cur,lista){
  const n=lista.filter(x=>x[0]).length, bien=n===lista.length;
  cur.tries=(cur.tries||0)+1;if(bien)cur.ok=1;save();
  if(cur!==s)return;
  caja.textContent=(bien?"¡Reto superado! ":"")+`${n} de ${lista.length} pruebas superadas\n`+lista.map(([ok,t])=>(ok?"✅ ":"❌ ")+t).join("\n");
  decorar();
}
function ejecutar(lang,code,fin){
  let t;
  if(lang==="js"){
    const src="onmessage=e=>{let o='';console.log=(...a)=>o+=a.join(' ')+'\\n';try{new Function(e.data)()}catch(x){o+=x.message}postMessage(o)}";
    const j=new Worker(URL.createObjectURL(new Blob([src],{type:"text/javascript"})));
    const end=o=>{clearTimeout(t);j.terminate();fin(o)};
    t=setTimeout(()=>end("Se detuvo: tardó más de 5 s."),5000);
    j.onmessage=e=>end(e.data);j.postMessage(code);return;
  }
  w=w||new Worker(URL.createObjectURL(new Blob([WK],{type:"text/javascript"})));
  const stop=m=>{clearTimeout(t);w.terminate();w=null;fin(m)};
  w.onmessage=e=>{if(e.data.go)t=setTimeout(()=>stop("Se detuvo: tardó más de 5 s."),5000);else{clearTimeout(t);fin(e.data.out)}};
  w.onerror=()=>stop("No se pudo cargar Python. Revisa tu conexión.");
  w.postMessage(code);
}
$("test").onclick=()=>{
  const l=$("lang").value,i=$("ex").value,cur=s;
  if(l==="html"){
    const doc=new DOMParser().parseFromString(cur.code,"text/html");
    resultado(cur,HTMLP[i].map(([sel,n])=>[doc.querySelectorAll(sel).length>=n,`Al menos ${n} <${sel}>`]));return;
  }
  const[py,js,casos]=PRUEBAS[i],datos=JSON.stringify(JSON.stringify(casos));
  const code=cur.code+(l==="py"
    ?`\nimport json\n_r=[]\nfor _a,_e in json.loads(${datos}):\n    try:\n        _v=${py}(*_a)\n        _r.append(type(_v)==type(_e) and _v==_e)\n    except Exception:\n        _r.append(False)\nprint("@@"+json.dumps(_r))\n`
    :`\nconsole.log("@@"+JSON.stringify(JSON.parse(${datos}).map(([a,e])=>{try{return ${js}(...a)===e}catch(x){return false}})));`);
  $("test").disabled=$("run").disabled=true;caja.textContent="Comprobando…";
  ejecutar(l,code,o=>{
    $("test").disabled=$("run").disabled=false;
    const m=o.match(/@@(\[.*\])/);
    if(!m){cur.tries=(cur.tries||0)+1;save();if(cur===s)caja.textContent="Tu código tiene un error:\n"+o;return}
    resultado(cur,JSON.parse(m[1]).map((ok,j)=>[ok,`${l==="py"?py:js}(${casos[j][0].map(x=>JSON.stringify(x)).join(", ")}) → ${JSON.stringify(casos[j][1])}`]));
  });
};
$("code").addEventListener("input",numeros);
$("code").addEventListener("scroll",numeros);
$("reset").addEventListener("click",numeros);
$("code").addEventListener("keydown",e=>{
  if(e.key!=="Enter")return;
  e.preventDefault();
  const antes=e.target.value.slice(0,e.target.selectionStart).split("\n").pop();
  document.execCommand("insertText",false,"\n"+antes.match(/^\s*/)[0]+(/[:{]\s*$/.test(antes)?"    ":""));
});
decorar();
