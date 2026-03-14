function tabuada(){
    var num1 = parseInt(document.getElementById("num1").value);
    
    let destino = document.getElementById("a"); 
    destino.innerHTML = "";
    
    for(var i = 1; i < 11; i++){
        let p = document.createElement("p");
        let mult = num1 * i;
        p.textContent = `${num1} x ${i} = ${mult}`;
        destino.append(p);
    } 
}