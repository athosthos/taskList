const inputTask = document.querySelector('.inputTask');
const btnAddTask = document.querySelector('.btnAddTask');
const tasks = document.querySelector('.tasks');

btnAddTask.addEventListener('click', function(e) {

    if (!inputTask.value) return; //caso o input tiver vazio, não faz nada
    createTask(inputTask.value);
    cleanInput();

})

inputTask.addEventListener('keypress', function(e) { //keypress: quando uma tecla é pressionada

    if (e.keyCode === 13) { //se o codigo da tecla pressionada for 13 (enter)
        if (!inputTask.value) return;
        createTask(inputTask.value);
        cleanInput();
    };

})

document.addEventListener('click', function(e) { //adiciona evento de click em todo o documento
    const el = e.target; //pega o elemento que foi clicado
    if (el.classList.contains('delete')) {
        el.parentElement.remove(); //remove o elemento pai do botão (que é a li)
    }
    saveTasks(); //chama a funcao de salvar tarefas, porque ele atualiza a lista de tarefas
})

function createTask(textInput) {
    const li = createLi();
    li.innerHTML = textInput;
    tasks.appendChild(li)
    btnDelete(li);
    saveTasks();
}

function createLi() {
    const li = document.createElement('li');
    return li;
}

function cleanInput() {
    inputTask.value = '';
    inputTask.focus(); //faz com que o cursor volte para o local
}

function btnDelete(li) {
    li.innerText += '  '
    const btnDelete = document.createElement('button')
    btnDelete.classList.add('delete')
    btnDelete.innerText = 'Delete'
    li.appendChild(btnDelete);
}

function saveTasks() {
    const liTasks = tasks.querySelectorAll('li'); //seleciona todas os li dentro de tasks(ul)
    const taskList = [];

    for (let task of liTasks) {
        let taskText = task.innerText; //pega o texto do li
        taskText = taskText.replace('Delete', '').trim(); //remove a palavra delete do botao e remove os espaços
        taskList.push(taskText); //adiciona o texto da tarefa no array
    }

    const tasksJSON = JSON.stringify(taskList); //converte o array em uma string JSON
    localStorage.setItem('tasks', tasksJSON); //salva a string JSON no localStorage do navegador | tasks é a chave e tasksJSON é o valor
}

function addSavedTasks() {
    const tasks = localStorage.getItem('tasks'); //pega o valor da chave tasks do localStorage
    const taskList = JSON.parse(tasks); //converte um JSON para um objeto JavaScript (nesse caso, um array)

    for (let task of taskList) {
        createTask(task);
    }
}