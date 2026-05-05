function gerarListaAleatoria() {
  var lista = document.getElementById("valores");

  lista.innerHTML = "";

  for (var i = 0; i < 10; i++) {
    var numero = Math.floor(Math.random() * 100);

    var item = document.createElement("div");
    item.className = "item";
    item.innerHTML = numero;

    lista.appendChild(item);
  }
}

function pegarValoresLista() {
  var lista = document.getElementById("valores");
  var elementos = lista.children;
  var valores = [];

  for (var i = 0; i < elementos.length; i++) {
    valores.push(Number(elementos[i].innerHTML));
  }

  return valores;
}

function atualizarLista(valores) {
  var lista = document.getElementById("valores");

  lista.innerHTML = "";

  for (var i = 0; i < valores.length; i++) {
    var item = document.createElement("div");
    item.className = "item";
    item.innerHTML = valores[i];

    lista.appendChild(item);
  }
}
