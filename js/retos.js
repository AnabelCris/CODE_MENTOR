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
