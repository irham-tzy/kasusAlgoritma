const prompt = require("prompt-sync")({ sigint: true });
console.log('====== TANGGAL SATU ======')
let h1 = Number(prompt('Masukan Hari    :'))
let b1 = Number(prompt('Masukan Bulan   :'))
let t1 = Number(prompt('Masukan Tahun   :'))
console.log('====== TANGGAL DUA ======')
let h2 = Number(prompt('Masukan Hari    :'))
let b2 = Number(prompt('Masukan Bulan   :'))
let t2 = Number(prompt('Masukan Tahun   :'))
let totalhari1 = (t1 * 365) + (b1 * 30) + h1
let totalhari2 = (t2 * 365) + (b2 * 30) + h2
let selisih = totalhari1 - totalhari2
if(selisih<0)
    selisih = selisih * -1

console.log ('jadi waktu yang di butuhkan adalah ' + selisih + ' hari')