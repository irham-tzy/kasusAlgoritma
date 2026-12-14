const prompt = require('prompt-sync')();

let tinggi = Number(prompt("Masukkan tinggi badan (cm):"));

let hasil = tinggi - 100;
let ideal = hasil - (10 / 100 * hasil);

console.log(`
    Tinggi badan: ${tinggi} cm
    Berat badan ideal: ${ideal.toFixed(2)} kg
`);