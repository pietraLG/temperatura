
let temperaturas = [12, 18, 27, 30, 22]


function calcularMedia(a) {
let soma = 0
let i = 0

while(i < a.length){
    soma = soma + a[i]
     i += 1
}

return soma / a.length

}


function classificarMedia(media) {
if (media < 15) {
return "Frio"
} else if (media >= 15 && media <= 25) {
return "Agradável"
} else {
return "Quente"
}
}

function contarAcima25(a) {
let contador = 0
let i = 0

while (i < a.length) {
if (a[i] > 25) {
contador++
}
i++
}

return contador
}


let media = calcularMedia(temperaturas)
let classificacao = classificarMedia(media)
let acima25 = contarAcima25(temperaturas)

console.log("Media das temperaturas:", media)
console.log("Classificacao:", classificacao)
console.log("Temperaturas acima de 25°C:", acima25)