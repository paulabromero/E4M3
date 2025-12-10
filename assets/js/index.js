// CAPTURA DE DATOS
const NOMBRE = prompt ("Ingresa tu nombre");
const APELLIDO = prompt ("Ingresa tu apellido");

// PROCESAMIENTO DE LOS NOMBRES
// Inicial: Toma la primera letra del nombre. Puedes usar slice(0, 1) o charAt(0).
// Apellido: Toma las primeras tres letras del apellido. Usa slice(0, 3).
// Formato: Convierte ambos fragmentos a minúsculas utilizando toLowerCase().

const PRIMERALETRA = NOMBRE.slice(0,1).toLowerCase();
const LETRASAPELLIDO = APELLIDO.slice(0,3).toLowerCase();
const NUMEROSRANDOM = Math.floor(Math.random() * 90) + 10;

const NOMBREUSUARIO = PRIMERALETRA.concat(LETRASAPELLIDO, NUMEROSRANDOM);

console.log("tu nombre de usuario es: "+ NOMBREUSUARIO);

alert("tu nombre de usuario es: "+ NOMBREUSUARIO)

