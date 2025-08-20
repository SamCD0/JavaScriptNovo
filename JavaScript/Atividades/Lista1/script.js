//OPERADORES ARITIMETICOS: 1
let altura = prompt("qual a altura do triangulo:")
let largura = prompt("qual a largura do triangulo:")
let area = altura * largura
console.log("a aréa do triangulo é", area, ".")
///////////////////////////////////////////////////////2
let num = 5
let dobro = num * 2
let divs = num / 2
console.log("dobro", dobro)
console.log("metade", divs)
///////////////////////////////////////////////////////3
let n1 = 7
let n2 = 8
let n3 = 5
let media = (n1 + n2 + n3)/3
console.log(media)
///////////////////////////////////////////////////////4
let tempcel = 12
let tempfar =  (tempcel * 9/5) + 32.
console.log(tempfar)
//OPERADORES RELACIONAIS: 1
let num1 = 6
let num2 = 4
if(num1 > num2) {
    console.log("Numero 1 é maior")
}else if (num1 < num2) {
    console.log("Numero 2 é maior")
} else {
    console.log("São iguais")
}
/////////////////////////////////////////////////////// 2
let idade = prompt("quantos anos")
if(idade >= 18 && idade <60) {
    console.log("Você é maior de idade")
} else if(idade >=60){
    console.log("Você é idoso")
}
///////////////////////////////////////////////////////
//ESTRUTURA CONDICIONAL - IF ELSE 1
let idadeDNV = prompt("quantos anos")
if(idadeDNV >= 18) {
    console.log("Você é maior de idade")
} else
    console.log("Você é Menor")
/////////////////////////////////////////////////////// 2
let Nota = prompt("qual foi sua nota")
    if(Nota >= 7) {
        console.log("aprovado")
    } else {
        console.log("reprovado")
    }
/////////////////////////////////////////////////////// 3
let temperatura = prompt("Como esta o clima hoje")
    if(temperatura >= 30) {
        console.log("esta calor")
    } else {
        console.log("esta frio")
}
/////////////////////////////////////////////////////// 4
let idads = prompt("Quantos anos você tem")
    if(idads < 12) {
        console.log("criança")
    } else if (idads >= 12 && idads <= 17) {
        console.log("adolescente")
    } else if(idads > 17 && idads <= 59 ) {
        console.log("adulto")
    } else console.log("idoso")
    /////////////////////////////////////////////////////// 5
let notasABC = prompt("qual foi a sua nota")
    if (notasABC >= 90 && notasABC <= 100) {
        console.log("Nota: A")
    } else if  (notasABC >= 80 && notasABC < 90) {
        console.log("Nota: B")
    } else if  (notasABC >= 70 && notasABC < 80) {
        console.log("Nota: C")
    } else if  (notasABC >= 60 && notasABC < 70) {
        console.log("Nota: D")
    } else if  (notasABC < 60) {
        console.log("Nota: F")
    } else console("Invalido")
    /////////////////////////////////////////////////////// 6
    let corrida = prompt("Qual é a distancia da corrida( Em metros )")
        if (corrida <= 400) {
            console.log("Pista Curta")
        } else if (corrida <= 800) {
            console.log("Pista Média")
        } else if (corrida <= 1200) {
            console.log("Pista Grande")
        } else if (corrida > 1200) {
            console.log("Pista Muito Longa")}
    /////////////////////////////////////////////////////// 7
 let pontuacao = prompt("Qual é a distancia da corrida( Em metros )")
    if (pontuacao <= 1000) {
        console.log("Pista Curta")
    } else if (pontuacao <= 5000) {
          console.pontuacao("Pista Média")
     } else if (pontuacao <= 10000) {
        console.log("Pista Grande")
    } else if (pontuacao > 10000) {
         console.log("Pista Muito Longa")}
    ///////////////////////////////////////////////////////1
    //Operadores Lógicos:
    let projetos = prompt("Quantos projetos você fez para a empresa")
    let exp = prompt("À quantos anos você trabalha nessa empresa")
        if (projetos >= 10 || exp >= 5){
            console.log("Você foi promovido")
        } else {
            console.log("Não elegivel a promoção")
        }

/////////////////////////////////////////////////////// 2
    let idadr = prompt("quantos anos vocÊ tem")
        if (idads >= 18 && idads <= 30) {
            console.log("permitda á entrada")
        } else {
            console.log("proibida á entrada")
        }

/////////////////////////////////////////////////////// 3