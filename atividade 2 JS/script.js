function comparar(jogador){
    let opcoes = ["pedra", "papel", "tesoura"];
    let maquina = opcoes[Math.floor(Math.random()*3)];

    let destino = document.getElementById("a");
    let p = document.createElement("p"); 

    if(jogador == maquina){
        p.textContent = "empate! A máquina escolheu " + maquina;
    } 
    else if  ((jogador == "pedra" && maquina == "tesoura") || (jogador == "papel" && maquina == "pedra") || (jogador == "tesoura" && maquina == "papel")
    ){
        p.textContent = "Você venceu! A máquina escolheu " + maquina;
    }
    else {
        p.textContent = "Você perdeu! A Máquina escolheu " + maquina;
    }
    destino.append(p); 
}