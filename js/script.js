
const mostraInfo = ()=>{
    let dados = localStorage.getItem('dados-tarefas');
    
    if( dados && JSON.parse(dados).length > 0){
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
        const getDados = JSON.parse(localStorage.getItem('dados-tarefas'));

        imprimeInfo([getDados]);
    }else{
        return;
    }
}

const carregaInfo = ()=>{
    if(localStorage.getItem("dados-tarefas")){
        const getDados = JSON.parse(localStorage.getItem("dados-tarefas"));
        console.log(getDados);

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
const enviaInfo = (dados)=>{
        console.log(`dados ${dados}`);
        if(localStorage.getItem('dados-tarefas')){
            let info = JSON.parse(localStorage.getItem("dados-tarefas"));
            dados.id = info.length + 1;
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
    const getDados = JSON.parse(localStorage.getItem('dados-tarefas'));
    getDados.forEach((element, index) => {
        if(element.id === dados.id && element.descricao === dados.descricao && 
            element.prioridade === dados.prioridade && element.categoria === dados.categoria &&
        element.status === dados.status && element.data === dados.data){
            getDados.splice(index, 1);
            console.log(getDados);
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
        console.log(getDados);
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
        filterTypeOpt.disabled = true;
        filterTypeOpt.selected = true;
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
        filterStatusOpt.value="concluidas";
        filterStatus.append(filterStatusOpt);

        filterStatusOpt = document.createElement('option');
        filterStatusOpt.text="Pendentes";
        filterStatusOpt.value="pendentes";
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
    if(dados.descricao != '' && dados.categoria != '0'){
        console.log([dados]);
        filtraDescCat([dados]);
    }else if(dados.descricao != ''){
        filtraDescCat([dados]);
        console.log([dados.descricao]);
    }else if(dados.categoria != '0'){

        console.log([dados.categoria])
    }else if(dados.categoria == '0' && dados.descricao == ''){

    };

}
const filtraDescCat = (dados)=>{
    const getDados = JSON.parse(localStorage.getItem('dados-tarefas'));
    console.log(dados);
    if(dados.status == "todos"){
        dados.status = "";
    }
    document.querySelector("#tasks").textContent="";

    if((dados.descricao).trim != '' && dados.categoria != '0' && dados.status != ''){
        getDados.forEach(element =>{
            if(element.descricao == dados.descricao && element.categoria == dados.categoria
            && element.status == dados.status){
                imprimeItem([dados]);
            }
        })
    }else if((dados.descricao).trim() != '' && dados.categoria == '0' && dados.status == ''){
        getDados.forEach(element =>{
            if(element.descricao == dados.descricao){
                imprimeItem([dados]);
            }
        })
    }else if((dados.descricao).trim == '' && dados.cateoria != '0' && dados.status == ''){
        getDados.forEach(element =>{
            if(element.categoria == dados.categoria){
                imprimeItem([dados]);
            }
        })
        getDados.forEach(element =>{
            if(element.status == dados.status){
                imprimeItem([dados]);
            }
        })
    }else if((dados.dados).trim() == '' && dados.categoria == "0" && dados.status != ''){
        
    }


    /*switch (dados){
        case (dados.descricao).trim != '':
        case dados.categoria != '0':
        case dados.status == '':
            getDados.forEach(element =>{
            switch(dados){
                case dados.descricao == element.descricao:
                case dados.categoria ==  element.categoria:
                case dados.status == "":
                    imprimeItem([dados]);
                }
            })
        case (dados.descricao).trim != '':
        case dados.categoria == '0':
        case dados.status == '':
            getDados.forEach(element =>{
            switch(dados){
                case dados.descricao == element.descricao:
                case dados.categoria ==  element.categoria:
                case dados.status == "":
                    imprimeItem([dados]);
                }
            })
        case (dados.descricao).trim != '':
        case dados.categoria == '0':
        case dados.status == 'concluida':
            getDados.forEach(element =>{
            switch(dados){
                case dados.descricao == element.descricao:
                case dados.status == element.status:
                    imprimeItem([dados]);
                }
            })
        case (dados.descricao).trim != '':
        case dados.categoria == '0':
        case dados.status == 'pendente':
            getDados.forEach(element =>{
            switch(dados){
                case dados.descricao == element.descricao:
                case dados.categoria ==  element.categoria:
                case dados.status == element.status:
                    imprimeItem([dados]);
                }
            })
        case (dados.descricao).trim != '':
        case dados.categoria == '0':
        case dados.status == '':
            getDados.forEach(element =>{
            switch(dados){
                case dados.descricao == element.descricao:
                case dados.categoria ==  element.categoria:
                case dados.status == "":
                    imprimeItem([dados]);
                }
            })


    }
    if((dados.descricao).trim() != '' && dados.categoria != "0"){
        
            /*if(element.descricao == dados.descricao && element.categoria == dados.categoria && dados.status == ""){
                imprimeItem([dados]);
            }
    else if((dados.descricao).trim() != "" && dados.categoria == "0"){
        getDados.forEach(element =>{
            switch(dados){
                case dados.descricao == element.descricao:
                case 
            }
        })
    }else if((dados.descricao).trim() == "" && dados.categoria != "0"){
        getDados.forEach(element =>{
            if(element.categoria == dados.categoria){
                imprimeItem([dados]);
            };
        }) 
    }*/

}
const imprimeInfo = ([dados])=>{
    console.log(dados);
    dados.forEach(element => {
                let div = document.querySelectorAll('article')[1].querySelector('div');
                div.textContent="";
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
const imprimeItem = ([element])=>{
    let div = document.querySelectorAll('article')[1].querySelector('div');
    div.textContent="";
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
            apagaInfo(element);
        })
        excluir.classList.add('excluir');
        excluir.append(excluirButton);

        divItem.append(concluir, excluir);
    }else{
        divItem.classList.add('concluida');
    }
    

    div.append(divItem);
}
carregaInfo();

document.forms[1].addEventListener('submit', (e)=>{
    e.preventDefault();
    filtraItens(document.forms[1]);
})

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