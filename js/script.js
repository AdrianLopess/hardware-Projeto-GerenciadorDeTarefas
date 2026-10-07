import { imprimeFiltro, imprimeInfo, imprimeItem, imprimeAside, filtraItens } from "./itens.js";
export const mostraInfo = ()=>{
    let getDados = localStorage.getItem('dados-tarefas');
    if(document.querySelectorAll('article')[1]){
        document.querySelectorAll('article')[1].remove();
    }
    
    if( getDados && JSON.parse(getDados).length > 0){
        let tarefas = document.createElement('article');
        tarefas.id="tarefas";
        document.body.insertBefore(tarefas, document.querySelector('footer'));
        let insert = document.querySelectorAll('article')[1];
        insert.textContent= "";
        let h3 = document.createElement('h3');
        h3.textContent = 'Lista de tarefas';
        let div = document.createElement('div');
        div.id="tasks";
        let filter = imprimeFiltro();
        document.body.classList.add('bodyComAside');

        insert.append(h3, filter, div);
        getDados = JSON.parse(getDados);

        imprimeInfo([getDados]);
    }else{
        if(document.body.classList.contains('bodyComAside')){
            document.body.classList.remove('bodyComAside');
        }
        if(document.querySelector('aside')){
            document.querySelector('aside').remove();
        }
        return;
    }
}

export const carregaInfo = ()=>{
    if(localStorage.getItem("dados-tarefas")){
        mostraInfo();
        return;
    }else{
        let dados = {
            'id': 1,
            'descricao': 'fazer o projeto de front',
            'categoria': 'estudos',
            'prioridade': 'alta',
            'data': '28-09-2026',
            'status': 'pendente'
        };
        localStorage.setItem('dados-tarefas', JSON.stringify([dados]));
        mostraInfo();
        return;
    }
}
export const enviaInfo = ([dados])=>{
    if(localStorage.getItem('dados-tarefas')){
        let info = JSON.parse(localStorage.getItem("dados-tarefas"));
        let max = 0;
        info.forEach(data => {
            if(data.id > max){
                max = data.id;
            }
        })
        dados.id = max + 1;
        info.push(dados);

        localStorage.setItem('dados-tarefas', JSON.stringify(info));
        return;
    }
    localStorage.setItem("dados-tarefas", JSON.stringify([dados]));
    return;
}

export const apagaTarefa = (dados)=>{
    const getDados = JSON.parse(localStorage.getItem('dados-tarefas'));
    getDados.forEach((element, index) => {
        if(element.id === dados.id && element.descricao === dados.descricao && 
            element.prioridade === dados.prioridade && element.categoria === dados.categoria &&
        element.status === dados.status && element.data === dados.data){
            getDados.splice(index, 1);
            localStorage.setItem('dados-tarefas', JSON.stringify(getDados));
            mostraInfo();
            return;
        }
    });

}
export const concluiTarefa = (dados)=>{
    const getDados = JSON.parse(localStorage.getItem('dados-tarefas'));
    let busca = getDados.find(element => element.id === dados.id);
    if(busca){
        busca.status = 'concluida';
        localStorage.setItem('dados-tarefas', JSON.stringify(getDados));
        mostraInfo();
        return;
    }
}

export const gerenciador = ()=>{
    document.forms[0].addEventListener('submit', (e)=>{
    e.preventDefault();
    const formInput = {
        'descricao': `${document.forms[0].desc.value}`,
        'categoria': `${document.forms[0].ctg.value}`,
        'prioridade': `${document.forms[0].prio.value}`,
        'data': `${document.forms[0].data.value}`,
        'status': `pendente`
    }
    enviaInfo([formInput]);
    carregaInfo();
    
    
})
}
export const formulario = ()=>{
        if(document.forms[1]){
        document.forms[1].addEventListener('submit', (e)=>{
            e.preventDefault();
            filtraItens(document.forms[1]);
        })
    }
}
