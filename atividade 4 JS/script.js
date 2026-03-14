function triangulo(){
    var num1 = parseInt(document.getElementById("num1").value);
    
    let destino = document.getElementById("a");
    destino.innerHTML = "";

    for(var i = 1; i < num1 + 1; i++){
        let p = document.createElement("p");
        p.textContent = "*".repeat(i);
        destino.append(p);
    }
}