const prompt = require('prompt-sync')({sigint: true})

let uang = Number(prompt('Masukan Uang Anda :'))

let seribu = Math.floor(uang / 1000)
    uang %= 1000
let seratus = Math.floor(uang / 100)
    uang %= 100
let limaPuluh = Math.floor(uang / 50)
    uang %= 50
let dualima = Math.floor(uang / 25)
    uang %= 25

console.log(`
    ${seribu} buah pecah RP1000
    ${seratus} buah pecah RP100
    ${limaPuluh} buah pecah RP50
    ${dualima} buah pecah RP25`)