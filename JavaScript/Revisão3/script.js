//SCRIPT.JS
//------------------
//FUNÇÕES
//FUNÇÃO DECLARATIVA
function saudacao(){
    console.log("Olá")
}       

saudacao() //executando/chamando a função
//FUNÇÃO COM PARAMETRO E RETORNO
function dobrar(numero) {
    return numero * 2
}
let resultado = dobrar(5)
console.log(resultado)

//FUNÇÃO ANÔNIMA
let mostrarMensagem = function() {
    console.log("Função anônima")
}
mostrarMensagem()
// ARROW FUNCTION
const somar = (a,b) =>{
    return a + b
}
console.log(somar(3,7))

//-------------------------------------------
//MANIPULAÇÂO DO DOM
let paragrafo = document.getElementById("mensagem")
paragrafo.innerText = "Texto Alterado"

let titulo = document.getElementById("titulo")
titulo.style.color = "blue"
titulo.style.fontSize = "30px"

let novoItem = document.createElement("li")
novoItem.innerText = "Novo Item"
document.body.appendChild(novoItem)

let apagar = document.getElementById("apagar")
apagar.remove()
//----------------------------------------------
//Eventos do DOM
botao.addEventListener("click", function() {
    alert("Voce apertou o botao")
})

function mostrarNome() {
    let nome = document.getElementById("nome").value
    document.getElementById("resposta").innerText = "voce digitou:" + nome
}


function mudarCor() {
    document.getElementById("caixa").style.backgroundColor = "blue"
}
function corOriginal() {
    document.getElementById("caixa").style.backgroundColor = "red"
    document.getElementById("caixa").innerText = "Passe o mouse aqui"
}