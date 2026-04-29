// 1. Factura de compra simple
let producto = prompt("Ingrese el nombre del producto: ");
let precio = parseFloat(prompt("Ingrese el precio del producto: "));
let cantidad = parseInt(prompt("Ingrese la cantidad comprada: "));
let total = precio * cantidad;
console.log(`El total a pagar por ${cantidad} ${producto} es: ${total}`);

// 2. Salario semanal
let horasTrabajadas = parseFloat(prompt("Ingrese el numero de horas trabajadas a la semana: "));
let valorHora = parseFloat(prompt("Ingrese el valor a pagar por hora: "));
let salarioSemanal = horasTrabajadas * valorHora;
console.log(`El salario semanal es: ${salarioSemanal}`);

// 3. Promedio de edad en un grupo
let edad1 = parseInt(prompt("Ingrese la edad de la persona 1: "));
let edad2 = parseInt(prompt("Ingrese la edad de la persona 2: "));
let edad3 = parseInt(prompt("Ingrese la edad de la persona 3: "));
let edad4 = parseInt(prompt("Ingrese la edad de la persona 4: "));
let promedioEdad = (edad1 + edad2 + edad3 + edad4) / 4;
console.log(`El promedio de edad del grupo es: ${promedioEdad}`);

// 4. Consumo de gasolina
let kilometrosRecorridos = parseFloat(prompt("Ingrese la cantidad de kilómetros recorridos: "));
let consumoKilometro = parseFloat(prompt("Ingrese el consumo por kilómetro (litros/km): "));
let litrosTotales = kilometrosRecorridos * consumoKilometro;
console.log(`Los litros totales consumidos son: ${litrosTotales}`);

// 5. Tiempo de viaje
let distancia = parseFloat(prompt("Ingrese la distancia del recorrido (km): "));
let velocidadPromedio = parseFloat(prompt("Ingrese la velocidad promedio (km/h):" ));
let tiempoEstimado = distancia / velocidadPromedio;
console.log(`El tiempo estimado del viaje es: ${tiempoEstimado} horas`);

// 6. Conversión de minutos a horas y minutos (Sin Math.floor)
let minutosTotales = parseInt(prompt("Ingrese un número de minutos:"));
let minutosRestantes = minutosTotales % 60;
let horas = (minutosTotales - minutosRestantes) / 60;
console.log(`${horas} horas y ${minutosRestantes} minutos`);

// 7. Cálculo de descuento simple
let precioOriginal = parseFloat(prompt("Ingrese el precio del producto:"));
let descuento = precioOriginal * 0.10;
let precioFinal = precioOriginal - descuento;
console.log(`El precio final con un 10% de descuento es: ${precioFinal}`);