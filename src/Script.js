const botao = document.getElementById("adicionar");
const tarefa = document.getElementById("nomeTarefa");
const lista = [];

botao.addEventListener("click", function(){

    if(tarefa.value!== "") {
        adicionarTarefa(tarefa.value);
        mostrarTarefa();
        tarefa.value = "";
    }

    console.log(lista);
});

function adicionarTarefa(nome){
    const novaTarefa = {
        nome: nome,
        dataCriacao: new Date().toLocaleDateString(),
        concluida: false
    };

    lista.push(novaTarefa);
}
function mostrarTarefa(){
    const div = document.getElementById("tarefas");
    div.innerHTML = "";

    lista.forEach(function (item, indice){
        div.innerHTML += `
        <p>
             Nome: ${item.nome} <br>
             Data: ${item.dataCriacao} <br>
             Status: ${item.concluida ? "Concluída" : "Pendente"}
             
             ${
                !item.concluida
                ?`<button onclick="marcarConcluida(${indice})">
                    Marcar como concluída?
                </button>`
                : ""
             }
             
             <button onclick="apagarTarefa(${indice})">Apagar tarefa</button>
        </p>
        <hr>
      `;
    })
}

function marcarConcluida(indice){
    lista[indice].concluida = true;
    mostrarTarefa();
}

function apagarTarefa(indice){
    lista.splice(indice, 1);
    mostrarTarefa();
}