

let destino = document.getElementById("a");
let p = document.createElement("p"); 
destino.append(p); 

function getRandomIntInclusive(min, max){
    min = Math.ceil(1);
    max = Math.floor(20)
    return Math.floor(Math.random() * (max - min + 1) + min);
}

var a = getRandomIntInclusive(1,20);

function comparar(){
    var num1 = parseInt(document.getElementById("num1").value);
    if(a != num1){
        if(a < num1){
            p.textContent = "O número secreto é menor que esse!"
        }
        if(a > num1){
            p.textContent = "O número secreto é maior que esse!"
        }
    }
    else{
        p.textContent = "Você achou o número secreto!"
    }
}