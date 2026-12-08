console.log ("Script ligado!");
function calcularTotal(diaria, noites) {
    if(noites >=7){
        return 0.9 *diaria * noites}
    else{ return diaria*noites}
    }
const botao = document.querySelector("#calcular")
botao.addEventListener("click", function () {
    console.log("Clicou!");
});

const campoDiaria = document.querySelector("#diaria");
const campoNoites = document.querySelector("#noites");
const resultado = document.querySelector("#resultado");
botao.addEventListener("click", function (){
    const diaria = Number(campoDiaria.value);
    const noites = Number(campoNoites.value);
    if (diaria<=0 || noites<=0){
        resultado.textContent="Preencha a diária de noites.";
        return;
    }
    const total = calcularTotal(diaria, noites);
    resultado.textContent = `Total: R$ ${total}`;
    total.toLocaleString("pt-BR", {style:"currency", currency:"BRL"})
});


