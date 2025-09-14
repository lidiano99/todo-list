const input = document.querySelector('.input-task');
const button = document.querySelector('.button-add-task');
const listaCompleta = document.querySelector('.list-tasks');

let minhaTarefa = [];

function adicionarNovaTarefa() {
    minhaTarefa.push({
        tarefa: input.value,
        concluida: false
    })
    

    input.value = '';

    mostrarTarefas()
}
function mostrarTarefas() {

    let novaLi = ''
 
    minhaTarefa.forEach((item,posicao) => {

        novaLi = novaLi + ` 
          <li class="task ${item.concluida && "done"}">
                <img src="./img/checked.png" alt="cheque na tarefa"onclick="concluirTarefa(${posicao})">
                <p>${item.tarefa}</p>
                <img src="./img/trash.png" alt="deletar tarefa" onclick="deletarTarefa(${posicao})">
            </li>
        `
      
        

    })

    listaCompleta.innerHTML = novaLi;
localStorage.setItem('lista', JSON.stringify(minhaTarefa));
}
 
function concluirTarefa(posicao) {
minhaTarefa[posicao].concluida = !minhaTarefa[posicao].concluida;
mostrarTarefas()
}
    
function deletarTarefa(posicao) {

minhaTarefa.splice(posicao, 1);
mostrarTarefas()

}
 function recarregarTarefas() {
let tarefasDoLocalStorage = localStorage.getItem('lista');
    minhaTarefa = JSON.parse(tarefasDoLocalStorage) || [];
mostrarTarefas();
 }
recarregarTarefas();


function mostrarAlerta(mensagem) {
    document.getElementById('alert-message').textContent = mensagem;
    document.getElementById('custom-alert').style.display = 'flex';
}
function fecharAlerta() {
    document.getElementById('custom-alert').style.display = 'none';
}

// Substitua alert() por mostrarAlerta():
document.querySelector('.button-add-task').addEventListener('click', function() {
    const input = document.querySelector('.input-task');
    if (input.value.trim() === "") {
        mostrarAlerta("Por favor, digite uma tarefa antes de adicionar!");
        return;
    }
    adicionarNovaTarefa();
});
