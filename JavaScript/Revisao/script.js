// SCRIPT.JS

//VARIAVEIS
let nome = "Samuel"
let idade = 17
let valor = prompt("De um valor:")

//Concatenação
console.log("Meu nome é ", nome," e tenho ", idade, " anos")
console.log(valor)

// OPERADORES ARITIMETICOS
let num1 = 3
let num2 = 2

let soma = num1 + num2
let menos = num1 - num2
let vezes = num1 * num2
let divisao = num1 / num2
let resto = num1 % num2

console.log(soma)
console.log(menos)
console.log(vezes)
console.log(divisao)
console.log(resto)

//OPERADORES RELACIONAIS
let valor1 = 10
let valor2 = 5
console.log(valor > valor2)
console.log(valor >= valor2)
console.log(valor < valor2)
console.log(valor <= valor2)    
console.log(valor == valor2)
console.log(valor != valor2)

//ESTRUTURA CONDICIONAL
let idade1 = 18
if(idade1 >= 18) {
    console.log("Você é maior de idade")
} else {
    console.log("Você é menor de idade")
}

let numero = Number(prompt("Digite um numero: "))
if(numero > 0) {
    console.log("é maior que 0")
}else if (numero < 0) {
    console.log("é menor que 0")
} else {
    console.log("O número é 0")
}

//OPERADORES LÓGICOS
let alunoSesi = true
let ensinoMedio = true
if (alunoSesi && ensinoMedio) {
    console.log("Pode fazer o técnico")
} else {
    console.log("Não pode fazer o técnico")
}

let numero1 = Number(prompt("Informe um número"))
if(numero1 >= 10 && numero1 <= 20) {
    console.log("Está entre 10 e 20")
} //Tudo tem que ser verdade
let numero2 = Number(prompt("Informe um numero"))
if (numero2 == 10 || numero2 == 20) {
    console.log("O número é 10 ou 20")
} //Um tem que ser verdade

//Switch Case
let opcao = 2
switch(opcao){
    case 1:
        console.log("Você escolheu a opção 1")
        break
    case 2: 
       console.log("Você escolheu a opção 2")
       break
       default: 
            console.log("Opção invalida")
}
let letra = "a"
    switch(letra) {
        case "a":
            console.log("Vogal")
            break
        case "b":
            console.log("Consoante")
            break
            default:
                console.log("Não é uma letra")        
}
//LAÇO DE REPETIÇÃO - WHILE
let numero3 = 1
while(numero3 <= 10) {
    console.log(numero3)
    numero3 += 1
}
let numero4 = 10
while(numero4 >= 1) {
    console.log(numero4)
    numero4 -= 1
}
let resposta = "não"
while(resposta == "não") {
    resposta = prompt("Deseja sair?")
}
//Laço de Repetição - Do...while
let contador = 0
do {
    console.log(contador)
    contador += 1
} while (contador <= 10)
    // Laço de Repetição - for
    for(let contador1 = 0; contador1 <= 10; 
        contador1 += 1) {
            console.log(contador1)
}
//ARRAY
let frutas = ["maçã", "banana", "laranja"]
console.log(frutas.length) //tamanho do array
frutas.push("uva")//Adiciona no final
frutas.pop() //Remove o último
frutas.shift() //Remove o primeiro
frutas.unshift("manga") //Adiciona no inicio

for(let i = 0; i < frutas.length; i+=1){
    console.log(frutas[i])
}//Mostrar o Array
    
    