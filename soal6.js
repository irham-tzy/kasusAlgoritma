const prompt = require('prompt-sync')();

let x = Number(prompt("Masukkan jarak (cm):"));

let km = Math.floor(x / 100000);
let sisa = x % 100000;

let meter = Math.floor(sisa / 100);
let cm = sisa % 100;

console.log(`
    ${km} km
    ${meter} m
    ${cm} cm
`);
