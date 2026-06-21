const input = document.querySelector('.input')
const botao = document.querySelector('.button')
const tarefas = document.querySelector('.tarefas')

botao.addEventListener('click' , function(){
   
    if(!input.value) return
    criaTarefa(input.value)

})

input.addEventListener('keypress', function(e) {
    if(e.keyCode === 13){
        //funcioonalidade do enter 
         if(!input.value) return
            criaTarefa(input.value)
             

    }
})

function criaLi(){
    const li = document.createElement('li')
    return li
}

function btnApagar(li){
    li.innerText += '   '
    //para dar o espaço entre o botao e o tetxt0
    const apagar = document.createElement('button')
    apagar.innerText = 'Apagar'
    apagar.setAttribute('class' , 'apagar')
    //aqui setei um atributo a chave é class e o valor e apagar 
    li.appendChild(apagar)
    //vira filgo de li

}

function limpaInput(){
    input.value = ''
    //apenas limpa o input 
    input.focus()
    //paara ficar com foco do mouse la 
}

function salvarTarefa(){
    const liTarefas = tarefas.querySelectorAll('li')
    //esse recebe todos os li que sao os itens
    const listaDeTarefas = []
    //um array  para armazenar as tarefas
    console.log(listaDeTarefas)

    for (let tarefas of liTarefas){
     
        let tarefaTexto = tarefas.innerText
        //tarefa texto recebe os itens 

        tarefaTexto = tarefaTexto.replace('Apagar', '').trim()//o trim é para removver espacos  
        console.log(tarefaTexto)

        listaDeTarefas.push(tarefaTexto)
        //coloquei no fim da variavel
    }
const tarefasJSON =JSON.stringify(listaDeTarefas)
//converti a lista d etarefas/array em json em versao de string
localStorage.setItem('tarefas', tarefasJSON)
//salvei num mini banco de dados do navegador e coloquei o tarefas qye é onde esta salvo e o tarefas.s=json que vai converter em json pra ficar salvo

}


function criaTarefa(texto){
    const li = criaLi()
    li.innerText = texto
    tarefas.appendChild(li)
    limpaInput()
    btnApagar(li)
    salvarTarefa()
    //colocamos grande parte das funcionalidades aqui     
}

function adidionaTarefasSalvas(){
    const tarefas =    localStorage.getItem('tarefas')
    //ele pega os itens de tarefa 
    const listaDeTarefas = JSON.parse(tarefas)
    //parse converte d evolta para string

    for(let tarefa of listaDeTarefas){
        criaTarefa(tarefa)
        //sempre que o site for aberto ele sera lido e aqui estamos desconfigurando o json para string para podermos deixar salvo e sempre que for aberto o site sera lido as informaçoes do array atraves do for 
    }

}

document.addEventListener('click',function(e){
    //funcionalidade de remover 
    const el = e.target
    
    if(el.classList.contains('apagar')) {
        el.parentElement.remove()
        //tira o parent
        salvarTarefa()
        //adiciona aqui o sallvar tarefa para remover as tarefas salvas tambem
    }
})
adidionaTarefasSalvas()
//aqui schamo a ufnction