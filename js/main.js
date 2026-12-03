let nombre = prompt("Ingresá tu nombre:");
let apellido = prompt("Ingresá tu apellido:");
const anioNacimiento = parseInt(prompt("Ingresá tu año de nacimiento:"));
let anioActual = 2026;
const edadUsuario = anioActual - anioNacimiento;

console.log("Hola, te llamas " + nombre + " " + apellido + ". Si naciste en el año " + anioNacimiento + ", probablemente tengas " + edadUsuario + " años.");
