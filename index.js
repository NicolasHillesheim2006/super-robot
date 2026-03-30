const calcular = document.getElementById('calcular');

function imc(){
    const nome = document.getElementById("nome").value;
    const altura = document.getElementById("altura").value;
    const peso = document.getElementById("peso").value;
    const resultado = document.getElementById("resultado");

    if (nome !== "" && altura !== "" && peso !== ""){

        const valorImc = (peso / (altura * altura)).toFixed(2);

        let classificacao = "";
            
            if (valorImc < 18.5){
                classificacao = "abaixo do peso"
            }
            else if (valorImc > 18.5 && valorImc < 24.9){
                classificacao ="Peso normal";}
            else if (valorImc >= 25 && valorImc <= 29.9){
                classificacao ="sobrepeso";
            }else {
                classificacao ="obesidade";}
            
        resultado.textContent = `${nome} voce esta ${classificacao} e seu IMC é de ${valorImc}`;
    }else {
    resultado.textContent = "preencha todos os campos!!"
    }
}
calcular.addEventListener('click', imc)



