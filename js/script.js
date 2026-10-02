
const mostraInfo = ()=>{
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

        insert.append(h3, filter, div);
        getDados = JSON.parse(getDados);

        imprimeInfo([getDados]);
    }else{
        return;
    }
}

const carregaInfo = ()=>{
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
const enviaInfo = ([dados])=>{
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

const apagaTarefa = (dados)=>{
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
const concluiTarefa = (dados)=>{
    const getDados = JSON.parse(localStorage.getItem('dados-tarefas'));
    let busca = getDados.find(element => element.id === dados.id);
    if(busca){
        busca.status = 'concluida';
        localStorage.setItem('dados-tarefas', JSON.stringify(getDados));
        mostraInfo();
        return;
    }
}
const imprimeFiltro = ()=>{
    let filter = document.createElement('form');
        filter.id="filtro";

        let filterText = document.createElement('input');
        filterText.type="text";
        filterText.name="filterText";
        filterText.placeholder="Insira uma descricao";

        let filterType = document.createElement('select');
        filterType.name="filterType";

        let filterTypeOpt = document.createElement('option');
        filterTypeOpt.textContent="---defina um categoria---";
        filterTypeOpt.value=0;
        filterType.append(filterTypeOpt);

        filterTypeOpt = document.createElement('option');
        filterTypeOpt.textContent="estudos";
        filterTypeOpt.value="estudos";
        filterType.append(filterTypeOpt);

        filterTypeOpt = document.createElement('option');
        filterTypeOpt.textContent="trabalho";
        filterTypeOpt.value="trabalho";
        filterType.append(filterTypeOpt);

        filterTypeOpt = document.createElement('option');
        filterTypeOpt.textContent="domestico";
        filterTypeOpt.value="domestico";
        filterType.append(filterTypeOpt);

        filterTypeOpt = document.createElement('option');
        filterTypeOpt.textContent="outros";
        filterTypeOpt.value="outros";
        filterType.append(filterTypeOpt);

        let filterStatus = document.createElement('select');
        filterStatus.name="filterStatus";

        let filterStatusOpt = document.createElement('option');
        filterStatusOpt.text="Todos";
        filterStatusOpt.value="todos";
        filterStatus.append(filterStatusOpt);

        filterStatusOpt = document.createElement('option');
        filterStatusOpt.text="Concluidas";
        filterStatusOpt.value="concluida";
        filterStatus.append(filterStatusOpt);

        filterStatusOpt = document.createElement('option');
        filterStatusOpt.text="Pendentes";
        filterStatusOpt.value="pendente";
        filterStatus.append(filterStatusOpt);

        let filterButton = document.createElement('input');
        filterButton.type="submit";
        filterButton.value="Filtrar";
        filterButton.name="filtrar";
        filter.append(filterText, filterType, filterStatus, filterButton);

        return filter;
}
const filtraItens = (filter)=>{
    let dados = {
        'descricao': `${(filter.filterText.value).trim()}`,
        'categoria': `${(filter.filterType.value).trim()}`,
        'status': `${(filter.filterStatus.value)}`
    };
    if(dados.descricao == '' && dados.categoria == '0' && dados.status == ''){
        mostraInfo();
    }else{
        filtraDados([dados]);
    }
    
}
const filtraDados = (dados)=>{
    const getDados = JSON.parse(localStorage.getItem('dados-tarefas'));
    const filtros = Object.entries(dados[0]);

    const filtrosPreenchidos = filtros.filter(([campo, valor]) => {

        if (campo === 'descricao') {
            return valor !== '';
        }

        if (campo === 'categoria') {
            return valor !== '0';
        }

        if (campo === 'status') {
            return valor !== '' && valor !== 'todos';
        }

        return false;
    });

    const filtro = getDados.filter(dado => {

        return filtrosPreenchidos.every(([campo, valor]) => {
            return dado[campo] === valor;
        });

    });
    
    console.log(filtrosPreenchidos);
    document.querySelector("#tasks").textContent=""; 

    filtro.forEach(dado =>{
        imprimeItem(dado);
    })



}
const imprimeInfo = ([dados])=>{
    const div = document.querySelectorAll('article')[1].querySelector('#tasks');
    div.textContent="";
    dados.forEach(element => {
                let divItem = document.createElement('div');
                divItem.classList.add('cards');
                
                if(element.prioridade == 'alta'){
                    divItem.classList.add('prioAlta');
                }else if(element.prioridade == 'media'){
                    divItem.classList.add('prioMedia');
                }else if(element.prioridade == 'baixa'){
                    divItem.classList.add('prioBaixa');
                }else{
                    console.log("Valor nao encontrado");
                }
    
                let desc = document.createElement('div');
                let descType = document.createElement('span');
                descType.textContent= "Descricao: ";
                let descInfo = document.createElement('span');
                descInfo.textContent=`${element.descricao}`;
                descInfo.classList.add('descricao');
                desc.append(descType, descInfo);
    
                let ctg = document.createElement('div');
                let ctgType = document.createElement('span');
                ctgType.textContent = `${element.categoria}`;
                ctg.classList.add('categoria');
                ctg.append(ctgType);
    
                let prio = document.createElement('div');
                let prioType = document.createElement('span');
                prioType.textContent="Prioridade: ";
                let prioInfo = document.createElement('span');
                prioInfo.textContent = `${element.prioridade}`;
                prioInfo.classList.add('prioridade');
                prio.append(prioType, prioInfo);
    
                let status = document.createElement('div');
                let statusType = document.createElement('span');
                statusType.textContent = 'Status: ';
                let statusInfo = document.createElement('span');
                statusInfo.textContent = `${element.status}`;
                statusInfo.classList.add('status');
                status.append(statusType, statusInfo);
                
                let data = document.createElement('div');
                let dataType = document.createElement('span');
                dataType.textContent = 'Prazo: ';
                let dataInfo = document.createElement('span');
                dataInfo.textContent = `${element.data}`;
                data.append(dataType, dataInfo);
    
                divItem.append(desc, ctg, prio, status, data);
    
                if(element.status === "pendente"){
                    divItem.classList.add('pendente');
                    let concluir = document.createElement('div');
                    let concluirButton = document.createElement('a');
                    concluirButton.href="#";
                    concluirButton.textContent="Concluir";
                    concluir.classList.add('concluir');
                    concluir.append(concluirButton);
                    concluirButton.addEventListener('click', (e)=>{
                        e.preventDefault();
                        concluiTarefa(element);
                    })
        
                    let excluir = document.createElement('div');
                    let excluirButton = document.createElement('a');
                    excluirButton.textContent = "Excluir";
                    excluirButton.href="#";
                    excluir.classList.add('excluir');
                    excluir.append(excluirButton);
                    excluirButton.addEventListener('click', (e)=>{
                        e.preventDefault();
                        apagaTarefa(element);
                    })
    
                    divItem.append(concluir, excluir);
                }else{
                    divItem.classList.add('concluida');
                }
                
    
                div.append(divItem);
        })
}
const imprimeItem = (element)=>{
    console.log(element)
    let div = document.querySelectorAll('article')[1].querySelector('#tasks');
    let divItem = document.createElement('div');
    divItem.classList.add('cards');
    
    if(element.prioridade == 'alta'){
        divItem.classList.add('prioAlta');
    }else if(element.prioridade == 'media'){
        divItem.classList.add('prioMedia');
    }else if(element.prioridade == 'baixa'){
        divItem.classList.add('prioBaixa');
    }else{
        console.log("Valor nao encontrado");
    }

    let desc = document.createElement('div');
    let descType = document.createElement('span');
    descType.textContent= "Descricao: ";
    let descInfo = document.createElement('span');
    descInfo.textContent=`${element.descricao}`;
    descInfo.classList.add('descricao');
    desc.append(descType, descInfo);

    let ctg = document.createElement('div');
    let ctgType = document.createElement('span');
    ctgType.textContent = `${element.categoria}`;
    ctg.classList.add('categoria');
    ctg.append(ctgType);

    let prio = document.createElement('div');
    let prioType = document.createElement('span');
    prioType.textContent="Prioridade: ";
    let prioInfo = document.createElement('span');
    prioInfo.textContent = `${element.prioridade}`;
    prioInfo.classList.add('prioridade');
    prio.append(prioType, prioInfo);

    let status = document.createElement('div');
    let statusType = document.createElement('span');
    statusType.textContent = 'Status: ';
    let statusInfo = document.createElement('span');
    statusInfo.textContent = `${element.status}`;
    statusInfo.classList.add('status');
    status.append(statusType, statusInfo);
    
    let data = document.createElement('div');
    let dataType = document.createElement('span');
    dataType.textContent = 'Prazo: ';
    let dataInfo = document.createElement('span');
    dataInfo.textContent = `${element.data}`;
    data.append(dataType, dataInfo);

    divItem.append(desc, ctg, prio, status, data);

    if(element.status === "pendente"){
        divItem.classList.add('pendente');
        let concluir = document.createElement('div');
        let concluirButton = document.createElement('a');
        concluirButton.href="#";
        concluirButton.textContent="Concluir";
        concluir.classList.add('concluir');
        concluir.append(concluirButton);
        concluirButton.addEventListener('click', (e)=>{
            e.preventDefault();
            concluiTarefa(element);
        })

        let excluir = document.createElement('div');
        let excluirButton = document.createElement('a');
        excluirButton.textContent = "Excluir";
        excluirButton.href="#";
        excluir.classList.add('excluir');
        excluir.append(excluirButton);
        excluirButton.addEventListener('click', (e)=>{
            e.preventDefault();
            apagaTarefa(element);
        })

        divItem.append(concluir, excluir);
    }else{
        divItem.classList.add('concluida');
    }
    

    div.append(divItem);
}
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

carregaInfo(); 
if(document.forms[1]){
    document.forms[1].addEventListener('submit', (e)=>{
        e.preventDefault();
        filtraItens(document.forms[1]);
    })
}
