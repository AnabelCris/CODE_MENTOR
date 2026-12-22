const R=[
{t:"Suma de pares",d:"Crea una función que reciba una lista de números enteros y devuelva la suma de los pares.",
h:["Necesitas una variable que vaya acumulando el resultado.","¿Qué operación te dice si un número es divisible para 2?","Recorre la lista. Si el residuo de dividir el número para 2 es 0, súmalo al acumulador y al final devuélvelo."],
py:["def suma_pares(numeros):\n    # tu código\n","def suma_pares(numeros):\n    total = 0\n    for n in numeros:\n        if n % 2 == 0:\n            total += n\n    return total"],
java:["static int sumaPares(int[] numeros) {\n    // tu código\n}","static int sumaPares(int[] numeros) {\n    int total = 0;\n    for (int n : numeros) {\n        if (n % 2 == 0) total += n;\n    }\n    return total;\n}"]},
{t:"Contar vocales",d:"Crea una función que reciba un texto y devuelva cuántas vocales (sin tilde) tiene.",
h:["Revisa el texto letra por letra y lleva un contador.","¿Cómo sabes si una letra pertenece al grupo \"aeiou\"? ¿Y si está en mayúscula?","Convierte el texto a minúsculas, recorre cada letra y aumenta el contador cuando esté dentro de \"aeiou\"."],
py:["def contar_vocales(texto):\n    # tu código\n","def contar_vocales(texto):\n    total = 0\n    for letra in texto.lower():\n        if letra in \"aeiou\":\n            total += 1\n    return total"],
java:["static int contarVocales(String texto) {\n    // tu código\n}","static int contarVocales(String texto) {\n    int total = 0;\n    for (char c : texto.toLowerCase().toCharArray()) {\n        if (\"aeiou\".indexOf(c) >= 0) total++;\n    }\n    return total;\n}"]},
{t:"Número mayor",d:"Crea una función que devuelva el número mayor de una lista no vacía, sin usar max().",
h:["Guarda el mayor que has visto hasta ahora.","¿Con qué valor deberías empezar si todos los números fueran negativos?","Empieza con el primer elemento, compara cada número con el guardado y reemplázalo si es mayor."],
py:["def mayor(numeros):\n    # tu código\n","def mayor(numeros):\n    m = numeros[0]\n    for n in numeros:\n        if n > m:\n            m = n\n    return m"],
java:["static int mayor(int[] numeros) {\n    // tu código\n}","static int mayor(int[] numeros) {\n    int m = numeros[0];\n    for (int n : numeros) {\n        if (n > m) m = n;\n    }\n    return m;\n}"]}];
R.push(
{t:"Factorial",d:"Crea una función que devuelva el factorial de un entero n (n >= 0, hasta 12).",
h:["El resultado se construye multiplicando.","¿Cuánto debe devolver cuando n es 0?","Empieza en 1 y multiplica por cada número desde 2 hasta n."],
py:["def factorial(n):\n    # tu código\n","def factorial(n):\n    r = 1\n    for i in range(2, n + 1):\n        r *= i\n    return r"],
java:["static int factorial(int n) {\n    // tu código\n}","static int factorial(int n) {\n    int r = 1;\n    for (int i = 2; i <= n; i++) r *= i;\n    return r;\n}"]},
{t:"Palíndromo",d:"Crea una función que indique si una palabra en minúsculas y sin tildes se lee igual al revés.",
h:["Compara la palabra consigo misma en otro orden.","¿Qué letra debe coincidir con la primera?","Invierte la palabra y compárala con la original."],
py:["def es_palindromo(p):\n    # tu código\n","def es_palindromo(p):\n    return p == p[::-1]"],
java:["static boolean esPalindromo(String p) {\n    // tu código\n}","static boolean esPalindromo(String p) {\n    return new StringBuilder(p).reverse().toString().equals(p);\n}"]});
// JavaScript, PHP y Dart para los 5 retos
[
[["sumaPares(numeros)","return numeros.filter(n => n % 2 === 0).reduce((a, b) => a + b, 0);"],["sumaPares($numeros)","return array_sum(array_filter($numeros, fn($n) => $n % 2 == 0));"],["int sumaPares(List<int> numeros)","return numeros.where((n) => n % 2 == 0).fold(0, (a, b) => a + b);"]],
[["contarVocales(texto)","return [...texto.toLowerCase()].filter(c => 'aeiou'.includes(c)).length;"],["contarVocales($texto)","return preg_match_all('/[aeiou]/i', $texto);"],["int contarVocales(String texto)","return texto.toLowerCase().split('').where((c) => 'aeiou'.contains(c)).length;"]],
[["mayor(numeros)","let m = numeros[0];\n  for (const n of numeros) if (n > m) m = n;\n  return m;"],["mayor($numeros)","$m = $numeros[0];\n  foreach ($numeros as $n) if ($n > $m) $m = $n;\n  return $m;"],["int mayor(List<int> numeros)","return numeros.reduce((a, b) => a > b ? a : b);"]],
[["factorial(n)","let r = 1;\n  for (let i = 2; i <= n; i++) r *= i;\n  return r;"],["factorial($n)","$r = 1;\n  for ($i = 2; $i <= $n; $i++) $r *= $i;\n  return $r;"],["int factorial(int n)","var r = 1;\n  for (var i = 2; i <= n; i++) r *= i;\n  return r;"]],
[["esPalindromo(p)","return p === [...p].reverse().join('');"],["esPalindromo($p)","return $p === strrev($p);"],["bool esPalindromo(String p)","return p == p.split('').reversed.join();"]]
].forEach((x,i)=>["js","php","dart"].forEach((l,j)=>{
  const[sig,body]=x[j], head=(l==="dart"?"":"function ")+sig+" {\n  ", pre=l==="php"?"<?php\n":"";
  R[i][l]=[pre+head+"// tu código\n}",pre+head+body+"\n}"];
}));
// Retos HTML
R.push(
{t:"Mi presentación",d:"Crea un título principal con tu nombre y un párrafo sobre ti.",
h:["Hay una etiqueta para el título más importante.","¿Qué etiqueta agrupa un párrafo de texto?","Usa un h1 para el nombre y un p debajo para la descripción; cierra ambas etiquetas."],
html:["<!-- tu código -->\n","<h1>Mi nombre</h1>\n<p>Estudio Software.</p>"]},
{t:"Lista con enlace",d:"Crea una lista de tres lenguajes y un enlace a una página web.",
h:["Una lista se forma con un contenedor y elementos.","¿Qué atributo indica el destino de un enlace?","Usa ul con tres li y una etiqueta a con href."],
html:["<!-- tu código -->\n","<ul>\n  <li>Java</li>\n  <li>Dart</li>\n  <li>PHP</li>\n</ul>\n<a href=\"https://developer.mozilla.org\">Aprender</a>"]});

// Dificultad: f = fácil, m = media, d = difícil (los retos anteriores son fáciles)
R.forEach(r=>r.dif="f");
const nuevo=(t,dif,d,h,codigo)=>{
  const r={t,dif,d,h};
  for(const[l,[sig,sol]]of Object.entries(codigo)){
    const arma=b=>l==="py"?`def ${sig}:\n${b.replace(/^/gm,"    ")}`
      :(l==="php"?"<?php\nfunction ":l==="js"?"function ":l==="java"?"static ":"")+`${sig} {\n${b.replace(/^/gm,"    ")}\n}`;
    r[l]=[arma(l==="py"?"# tu código\n":"// tu código"),arma(sol)];
  }
  R.push(r);
};
nuevo("Número primo","m","Crea una función que indique si un entero n es primo.",
["Un primo solo se divide para 1 y para sí mismo.","¿Qué pasa con los números menores que 2? ¿Hasta dónde necesitas probar divisores?","Descarta n < 2 y prueba divisores desde 2 mientras i * i <= n."],{
py:["es_primo(n)","if n < 2:\n    return False\ni = 2\nwhile i * i <= n:\n    if n % i == 0:\n        return False\n    i += 1\nreturn True"],
java:["boolean esPrimo(int n)","if (n < 2) return false;\nfor (int i = 2; i <= n / i; i++)\n    if (n % i == 0) return false;\nreturn true;"],
js:["esPrimo(n)","if (n < 2) return false;\nfor (let i = 2; i * i <= n; i++)\n    if (n % i === 0) return false;\nreturn true;"],
php:["esPrimo($n)","if ($n < 2) return false;\nfor ($i = 2; $i * $i <= $n; $i++)\n    if ($n % $i == 0) return false;\nreturn true;"],
dart:["bool esPrimo(int n)","if (n < 2) return false;\nfor (var i = 2; i * i <= n; i++) {\n    if (n % i == 0) return false;\n}\nreturn true;"]});
nuevo("Segundo mayor","m","Devuelve el segundo número más grande (distinto del mayor) de una lista que tiene al menos dos valores diferentes.",
["Puedes resolverlo en dos pasos.","Si ya conoces el mayor, ¿qué números te quedan por comparar?","Halla el mayor; luego busca el mayor entre los que son distintos de él."],{
py:["segundo_mayor(numeros)","primero = max(numeros)\nreturn max(n for n in numeros if n != primero)"],
java:["int segundoMayor(int[] numeros)","int a = Integer.MIN_VALUE, b = Integer.MIN_VALUE;\nfor (int n : numeros) {\n    if (n > a) { b = a; a = n; }\n    else if (n < a && n > b) b = n;\n}\nreturn b;"],
js:["segundoMayor(numeros)","const a = Math.max(...numeros);\nreturn Math.max(...numeros.filter(n => n !== a));"],
php:["segundoMayor($numeros)","$a = max($numeros);\nreturn max(array_filter($numeros, fn($n) => $n != $a));"],
dart:["int segundoMayor(List<int> numeros)","final u = numeros.toSet().toList()..sort();\nreturn u[u.length - 2];"]});
nuevo("Búsqueda binaria","d","En una lista ordenada sin repetidos, devuelve la posición del valor x, o -1 si no está. No uses funciones de búsqueda.",
["Aprovecha que la lista está ordenada.","Si el elemento del medio es menor que x, ¿qué mitad puedes descartar?","Mantén un inicio y un fin, mira el medio y reduce el rango hasta encontrar x o quedarte sin elementos."],{
py:["buscar(lista, x)","i, f = 0, len(lista) - 1\nwhile i <= f:\n    m = (i + f) // 2\n    if lista[m] == x:\n        return m\n    if lista[m] < x:\n        i = m + 1\n    else:\n        f = m - 1\nreturn -1"],
java:["int buscar(int[] lista, int x)","int i = 0, f = lista.length - 1;\nwhile (i <= f) {\n    int m = (i + f) / 2;\n    if (lista[m] == x) return m;\n    if (lista[m] < x) i = m + 1; else f = m - 1;\n}\nreturn -1;"],
js:["buscar(lista, x)","let i = 0, f = lista.length - 1;\nwhile (i <= f) {\n    const m = Math.floor((i + f) / 2);\n    if (lista[m] === x) return m;\n    if (lista[m] < x) i = m + 1; else f = m - 1;\n}\nreturn -1;"],
php:["buscar($lista, $x)","$i = 0; $f = count($lista) - 1;\nwhile ($i <= $f) {\n    $m = intdiv($i + $f, 2);\n    if ($lista[$m] == $x) return $m;\n    if ($lista[$m] < $x) $i = $m + 1; else $f = $m - 1;\n}\nreturn -1;"],
dart:["int buscar(List<int> lista, int x)","var i = 0, f = lista.length - 1;\nwhile (i <= f) {\n    final m = (i + f) ~/ 2;\n    if (lista[m] == x) return m;\n    if (lista[m] < x) { i = m + 1; } else { f = m - 1; }\n}\nreturn -1;"]});
nuevo("Paréntesis balanceados","d","Indica si un texto formado solo por ()[]{} está correctamente balanceado.",
["El último que se abre es el primero que se cierra.","¿Qué estructura de datos devuelve primero lo último que guardaste?","Usa una pila: guarda las aperturas y, al cerrar, comprueba que coincida con la del tope. Al final debe quedar vacía."],{
py:["balanceado(t)","pila = []\npares = {')': '(', ']': '[', '}': '{'}\nfor c in t:\n    if c in pares:\n        if not pila or pila.pop() != pares[c]:\n            return False\n    else:\n        pila.append(c)\nreturn not pila"],
java:["boolean balanceado(String t)","StringBuilder p = new StringBuilder();\nfor (char c : t.toCharArray()) {\n    int k = \")]}\".indexOf(c);\n    if (k < 0) p.append(c);\n    else {\n        if (p.length() == 0 || p.charAt(p.length() - 1) != \"([{\".charAt(k)) return false;\n        p.setLength(p.length() - 1);\n    }\n}\nreturn p.length() == 0;"],
js:["balanceado(t)","const p = [], pares = { ')': '(', ']': '[', '}': '{' };\nfor (const c of t) {\n    if (c in pares) { if (p.pop() !== pares[c]) return false; }\n    else p.push(c);\n}\nreturn p.length === 0;"],
php:["balanceado($t)","$p = []; $pares = [')' => '(', ']' => '[', '}' => '{'];\nforeach (str_split($t) as $c) {\n    if (isset($pares[$c])) { if (array_pop($p) !== $pares[$c]) return false; }\n    else if ($c !== '') $p[] = $c;\n}\nreturn count($p) == 0;"],
dart:["bool balanceado(String t)","final p = <String>[];\nconst pares = {')': '(', ']': '[', '}': '{'};\nfor (final c in t.split('')) {\n    if (pares.containsKey(c)) {\n        if (p.isEmpty || p.removeLast() != pares[c]) return false;\n    } else {\n        p.add(c);\n    }\n}\nreturn p.isEmpty;"]});
R.push(
{t:"Tabla de horario",dif:"m",d:"Crea una tabla con encabezados Materia y Hora, y dos filas de datos.",
h:["Una tabla se arma fila por fila.","¿En qué se diferencia una celda de encabezado de una de datos?","Usa table, una fila tr con dos th y dos filas tr con dos td."],
html:["<!-- tu código -->\n","<table>\n  <tr><th>Materia</th><th>Hora</th></tr>\n  <tr><td>Web</td><td>07:00</td></tr>\n  <tr><td>Digitales</td><td>09:00</td></tr>\n</table>"]},
{t:"Formulario accesible",dif:"d",d:"Crea un formulario con nombre y correo obligatorios, cada uno con su etiqueta asociada, y un botón de envío.",
h:["Cada campo necesita un texto que lo describa.","¿Cómo se conecta una etiqueta con su campo?","Usa form, label con for, input con id, type y required, y un button."],
html:["<!-- tu código -->\n",'<form>\n  <label for="n">Nombre</label>\n  <input id="n" type="text" required>\n  <label for="c">Correo</label>\n  <input id="c" type="email" required>\n  <button type="submit">Enviar</button>\n</form>']});
