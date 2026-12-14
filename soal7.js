const prompt = require('prompt-sync')();

let meter = Number(prompt("Masukkan panjang benda (meter):"));

let inch = (meter * 1000) / 25.4;
let kaki = (meter * 100) / 30.48;
let yard = meter / 0.9144;

console.log(`
    ${inch} inch
    ${kaki} kaki
    ${yard} yard
`);