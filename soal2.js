const prompt = require("prompt-sync")({ sigint: true });
let input = prompt("masukan angka : ")
let tahun = Math.floor(input / 365)
let bulan = Math.floor((input % 365) / 30)
let hari = input % 30
console.log(tahun + " tahun " + bulan + " bulan " + hari + " hari ")