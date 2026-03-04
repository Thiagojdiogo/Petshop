function cadastrarPet() {

  let nomePet = document.getElementById("nome").value;
  let especiePet = document.getElementById("especie").value;

  let opcaoSexo = document.querySelector('input[name="sexo"]:checked');
  let sexoPet = "Não informado";

  if (opcaoSexo) {
    sexoPet = opcaoSexo.value;
  }

  let servicosSelecionados = document.querySelectorAll(".serv:checked");
  let listaServicos = "";

  for (let cont = 0; cont < servicosSelecionados.length; cont++) {
    let nomeServico = servicosSelecionados[cont].value;
    listaServicos += nomeServico + " ";
  }

  localStorage.setItem("nomePet", nomePet);
  localStorage.setItem("especiePet", especiePet);
  localStorage.setItem("sexoPet", sexoPet);
  localStorage.setItem("listaServicos", listaServicos);

  window.location.href = "comprovante.html";
}