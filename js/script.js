
const mostraInfo = (getDados)=>{
    document.querySelectorAll('article')[1].querySelector('div').textContent="";
    getDados.forEach(element => {
            let div = document.querySelectorAll('article')[1].querySelector('div');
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
                concluirButton.addEventListener('click', (e)=>{
                    e.preventDefault();
                    stopPropagtion();
                    concluiTarefa(element);
                })
                concluir.classList.add('concluir');
                concluir.append(concluirButton);
    
                let excluir = document.createElement('div');
                let excluirButton = document.createElement('a');
                excluirButton.textContent = "Excluir";
                excluirButton.href="#";
                excluirButton.addEventListener('click', (e)=>{
                    e.preventDefault();
                    stopPropagation();
                    apagaInfo(element);
                })
                excluir.classList.add('excluir');
                excluir.append(excluirButton);

                divItem.append(concluir, excluir);
            }else{
                divItem.classList.add('concluida');
            }
            

            div.append(divItem);
    })
}

const carregaInfo = ()=>{
    if(localStorage.getItem("dados-tarefas")){
        const getDados = JSON.parse(localStorage.getItem("dados-tarefas"));
        console.log(getDados);

        if(!document.querySelectorAll('article')[1].querySelector('h3') && !document.querySelectorAll('article')[1].querySelector('div')){
            let insert = document.querySelectorAll('article')[1];
            let h3 = document.createElement('h3');
            h3.textContent = 'Lista de tarefas';
            let div = document.createElement('div');
            div.id="tasks";
            insert.append(h3, div);

        }
        mostraInfo(getDados);
    }else{
        let dados = {
            'descricao': 'Fazer o projeto de front',
            'categoria': 'Estudos',
            'prioridade': 'alta',
            'data': '28-09-2026',
            'status': 'pendente'
        };

        localStorage.setItem('dados-tarefas', JSON.stringify([dados]));
        const getDados = JSON.parse(localStorage.getItem("dados-tarefas"));

        if(!document.querySelectorAll('article')[1].querySelector('h3') && !document.querySelectorAll('article')[1].querySelector('div')){
            let insert = document.querySelectorAll('article')[1];
            let h3 = document.createElement('h3');
            h3.textContent = 'Lista de tarefas';
            let div = document.createElement('div');
            div.id="tasks";
            insert.append(h3, div);

            mostraInfo(getDados);
        }
        
        mostraInfo(getDados);
    }
}
const enviaInfo = (dados)=>{
        console.log(`dados ${dados}`);
        if(localStorage.getItem('dados-tarefas')){
            let info = JSON.parse(localStorage.getItem("dados-tarefas"));
            info.push(dados);

            localStorage.setItem('dados-tarefas', JSON.stringify(info));
            console.log(JSON.parse(localStorage.getItem('dados-tarefas')))
            return;
        }
        localStorage.setItem("dados-tarefas", JSON.stringify([dados]));
        console.log(JSON.parse(localStorage.getItem('dados-tarefas')));
    return;
}
const apagaInfo = (dados)=>{

}
const concluiTarefa = (dados)=>{

}
carregaInfo();

document.forms[0].addEventListener('submit', (e)=>{
    e.preventDefault();
    const formInput = {
        'descricao': `${document.forms[0].desc.value}`,
        'categoria': `${document.forms[0].ctg.value}`,
        'prioridade': `${document.forms[0].prio.value}`,
        'data': `${document.forms[0].data.value}`,
        'status': `pendente`
    }
    console.log(formInput);
    
    enviaInfo(formInput);
    carregaInfo();


})