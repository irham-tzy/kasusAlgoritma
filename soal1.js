const prompt = require("prompt-sync")({ sigint: true });
let input = prompt("masukan angka : ")
let hari = Math.floor(input / 86400)
let jam = Math.floor((input % 86400) / 3600)
let menit = Math.floor((input % 3600) / 60)
let detik = input % 60
console.log(hari + " hari " + jam + " jam " + menit + " menit " + detik + " detik ")