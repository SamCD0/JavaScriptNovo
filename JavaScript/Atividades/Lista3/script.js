
//----------------------1
function saudacao(){
    console.log("Sejá bem vindo")
}
saudacao()
//----------------------2
function nome(myName) {
    return  "ola " + myName
}
let meuNome = nome("Samuel")
console.log(meuNome)
//----------------------3
let mensagemSecreta = function() {
    console.log("Segredo")
}
mensagemSecreta()
//----------------------4
const somar = (a,b) =>{
    return a * b
}
console.log(somar(Number(prompt("numero1")), Number(prompt("numero2"))))
//----------------------5
let botao = document.getElementById("botaoManeiro")
botao.addEventListener("click", function() {
    let paragrafo = document.getElementById("textoLegal")
    paragrafo.innerText = "Texto alterado"
})
let body = document.getElementById("body")
let otroBotao = document.getElementById("corMudar")
otroBotao.addEventListener("click", function() {
    body.style.backgroundColor = "blue"
})
//-----------------------6
let listaBotao = document.getElementById("lista")
listaBotao.addEventListener("click", function(){
    document.createElement("li")
    document.appendChild("li")
})
