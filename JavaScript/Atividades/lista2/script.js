//Entrada de Dados:
let saudacao = prompt("Qual seu nome?")
console.log("Seja bem vindo(a)", saudacao)

//-----------------------------------------

const input = document.getElementById("paragrafo")
const botao = document.getElementById("botao")
const mensagem = document.getElementById("mensagem")

botao.addEventListener("click", () => {
    mensagem.innerText = paragrafo.value
})
//-----------------------------------------
//Conversão de Tipos:
let num1 = Number(prompt("Escolha um numero"))
let num2 = Number(prompt("Escolha mais um"))
console.log("A soma dos dois numeros é", num1 + num2)

//-----------------------------------------
let numA = (prompt("Fale um numero para um texto"))
let sla = ("blah blah blah blah")
console.log(sla + numA)
//------------------------------------------
let idade = Number(prompt("Quantos anos vc tem"))
if (idade >= 18){
    console.log("maior de idade")
} else console.log("menor de idade")
//-----------------------------------------
//Funções de Texto:
let frase = prompt("Escreva o que quiser")
console.log(frase)
console.log(frase.length)
console.log(frase.toUpperCase())
console.log(frase.toLowerCase())
console.log(frase.includes("quadrado"))
console.log(frase.charAt(3))
console.log(frase.replace("odeio", "amo"))
//---------------------------------------
//Funções Matematicas
let aleatorio = Math.floor(Math.random()*10)+1
let adivinho = Number(prompt("Adivinhe o numero"))
if (adivinho == aleatorio) {
    console.log("parabens, vc adivnhou")
} else console.log("errrrrrrrrrrrrrrou")
//---------------------------------------
let decimal = Number(prompt("Escreva um numero decimal"))
console.log(Math.ceil(decimal))
console.log(Math.floor(decimal))
console.log(Math.round(decimal))
//--------------------------------------
let maior = Math.max(1, 15, 3, -1, 12, 27, 101, 0, 7, 7000000003)
let menor = Math.min(1, 15, 3, -1, 12, 27, 101, 0, 7, 7000000003)
console.log("Maior: ", maior)
console.log("Menor: ", menor)
//------------------------------------
let outruNum = Number(prompt("Voce sabe o que fazer; numero"))
console.log(Math.abs(outruNum))
console.log(outruNum**4)
console.log(Math.sqrt(outruNum))
//------------------------------------
//Datas
let data = new Date()
let dataFormatada = data.getDate() + "/" +(data.getMonth()+ 1) + "/" + data.getFullYear()
    console.log("Hoje é: "+ dataFormatada) 
//------------------------------------
const hoje = new Date()
const aniversario = new Date("2026-06-06")
const diferenca = aniversario - hoje
const diasPassados = Math.floor(diferenca/ (1000 * 60 * 60 * 24))

console.log("faltam ", diasPassados, "para seu aniversario")
