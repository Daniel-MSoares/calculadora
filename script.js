// DESAFIO: implemente a lógica da calculadora neste arquivo.
// Dica: selecione o visor e os botões usando document.querySelector / querySelectorAll.
// O visor é o único campo que deve exibir os números e os resultados.

//seleciona todos os botões numéricos da calculadora
const botoesNumericos = document.querySelectorAll("[data-numero]");
//adiciona um evento de clique a cada botão numérico
botoesNumericos.forEach((botao) => {
  botao.addEventListener("click", () => {
    atualizarVisor(botao.dataset.numero);
  });
});
//adiciona o número que foi clicado no texto do vizor da calculadora
function atualizarVisor(valor) {
  const visor = document.querySelector("#visor");

  // limita o tamanho do visor a 10 caracteres,
  // se o tamanho for maior que 10, não adiciona mais números
  if (visor.value.length >= 10) {
    return alert("Limite de 10 caracteres atingido!");
  }

  /*usa if ternario para verificar se o visor está vazio, se estiver,
  substitui pelo valor clicado, caso contrário, adiciona
  o valor clicado ao final do visor*/
  visor.value = visor.value === "0" ? valor : visor.value + valor;
}
