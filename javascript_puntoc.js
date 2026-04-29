//1. Saludo personalizado
let nombre = prompt("Por favor, ingresa tu nombre:");
let edad = prompt("Por favor, ingresa tu edad:");

console.log("Hola " + nombre + ", tienes " + edad + " años.");


//2. Área de un rectángulo
let base = prompt ("Por favor, ingrese la base del rectangulo");
let altura = prompt ("Por favor, ingrese la altura del rectangulo");
let area = base * altura;

console.log("El area del rectangulo es " + area);

//3. Promedio de tres notas
let nota1 = parseFloat(prompt ("Por favor, ingrese la primera calificacion"));
let nota2 = parseFloat(prompt ("Por favor, ingrese la segunda calificacion"));
let nota3 = parseFloat(prompt ("Por favor, ingrese la tercera calificacion"));
let promedioNota = (nota1 + nota2 + nota3)/3;

console.log("El promedio de las calificaciones es de: " + promedioNota);

//4. Conversión de monedas
let pesos = Number(prompt("Ingrese la cantidad en pesos colombianos:"));
let dolares = pesos / 4000;
console.log(pesos + " COP equivalen a " + dolares + " USD.");

//5. Conversión de temperatura
let celsius = Number(prompt("Ingrese la temperatura en grados celsius"));
let fahrenheit = (celsius * 9/5) + 32;
console.log(celsius + " grados celsius equivalen a " + fahrenheit + " grados Fahrenheit.");

//6. Calcular perímetro de un cuadrado
let longitud = parseFloat(prompt ("Por favor, ingrese la longitud del lado"));
let perimetro = longitud * 4;
console.log("El perimetro del cuadrado es " + perimetro);

//7. Calcular el doble y el triple
let numero = parseInt(prompt("Digite porfavor un numero: "));
let doble = numero * 2;
let triple = numero * 3;
console.log("El doble del numero es: "+ doble + " y el triple del numero es: " + triple);
