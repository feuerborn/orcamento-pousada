console.log ("Script ligado!");
function calcularTotal(diaria, noites, hospedes) {
    const hospedesExtras = Math.max(0, hospedes - 2);
    const diariaComExtras = diaria + hospedesExtras * 40;
    if(noites >=7){
        return 0.9 *diariaComExtras * noites}
    else{ return diariaComExtras*noites}
    }
const botao = document.querySelector("#calcular");
const campoDiaria = document.querySelector("#diaria");
const campoNoites = document.querySelector("#noites");
const campoHospedes = document.querySelector("#hospedes");
const resultado = document.querySelector("#resultado");
botao.addEventListener("click", function (){
    const diaria = Number(campoDiaria.value);
    const noites = Number(campoNoites.value);
    const hospedes = Number(campoHospedes.value);
    if (diaria<=0 || noites<=0 || hospedes<=0){
        resultado.textContent="Preencha a diária, as noites e os hóspedes.";
        return;
    }
    const total = calcularTotal(diaria, noites, hospedes);
    const totalFormatado = total.toLocaleString("pt-BR", {style:"currency", currency:"BRL"});
    resultado.textContent = `Total: ${totalFormatado}`;
});


