const prompt = require("prompt-sync")({ sigint: true });
let x = Number(prompt("angka X :"))
let y = Number(prompt("angka y :"))
let z = Number(prompt("angka z :"))
console.log (`x:${x} y:${y} z:${z}`)
console.log (`y:${y} z:${z} x:${x}`)