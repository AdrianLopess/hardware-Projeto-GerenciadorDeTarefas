console.log(document.forms[0]);
document.forms[0].addEventListener('submit', (e)=>{
    alert("OLA");
    e.preventDefault();
    const formInput = [{
        'descricao': `${document.forms[0].desc.value}`,
        'categoria': `${document.forms[0].ctg.value}`,
        'prioridade': `${document.forms[0].prio.value}`,
        'data': `${document.forms[0].data.value}`
    }]
    console.log(formInput);
    
    enviaInfo(formInput);
    carregaInfo();


})
console.log(JSON.parse(localStorage.getItem('dados-tarefas')));


const carregaInfo = ()=>{
    if(localStorage.getItem("dados-tarefas")){
        const getDados = JSON.parse(localStorage.getItem("dados-tarefas"));
        console.log(getDados);

        let insert = document.querySelectorAll('article')[1];
        let h3 = document.createElement('h3');
        h3.textContent = 'Lista de tarefas';
        let div = document.createElement('div');
        div.id="tasks";
        insert.append(h3, div);
    }else{
        let dados = [{
            'descricao': 'Fazer o projeto de front',
            'categoria': 'Estudos',
            'prioridade': 'alta',
            'data': '28-09-2026'
        }]
        localStorage.setItem('dados-tarefas', JSON.stringify(dados));
        const getDados = JSON.parse(localStorage.getItem("dados-tarefas"));

        let insert = document.querySelectorAll('article')[1];
        let h3 = document.createElement('h3');
        h3.textContent = 'Lista de tarefas';
        let div = document.createElement('div');
        div.id="tasks";
        insert.append(h3, div);

        getDados.forEach(element => {
            let divItem = document.createElement('div');
            divItem.classList.add('cards');
            
            if(element.prio == 'alta'){
                divItem.classList.add('prioAlta');
            }else if(element.prio == 'media'){
                divItem.classList.add('prioMedia');
            }else if(element.prio == 'baixa'){
                divItem.classList.add('prioBaixa');
            }else{
                console.log("Valor nao encontrado");
            }

            let desc = document.createElement('div');
            let descType = document.createElement('span');
            descType.textContent= "Descricao: ";
            let descInfo = document.createElement('span');
            descInfo.textContent=`${element.desc}`;
            desc.append(descType, descInfo);

            let ctg = document.createElement('div');
            let ctgType = document.createElement('span');
            ctgType.textContent = `${element.ctg}`;
            ctg.append(ctgType);

            let prio = document.createElement('div');
            let prioType = document.createElement('span');
            prioType.textContent="Prioridade: ";
            let prioInfo = document.createElement('span');
            prioInfo.textContent = `${element.prio}`;
            prio.append(prioType, prioInfo);

            let data = document.createElement('div');
            let dataType = document.createElement('span');
            dataType.textContent = 'Prazo: ';
            let dataInfo = document.createElement('span');
            dataInfo.textContent = `${element.data}`;
            data.append(dataType, dataInfo);

            divItem.append(desc, ctg, prio, data);
        });
    }
}
const enviaInfo = (dados)=>{
    if(Array.isArray(dados) === true){
        console.log(`dados ${dados}`);
        if(localStorage.getItem('dados-tarefas')){
            let info = JSON.parse(localStorage.getItem("dados-tarefas"));
            info.push(dados);

            localStorage.setItem('dados-tarefas', JSON.stringify(info));
            console.log(JSON.parse(localStorage.getItem('dados-tarefas')))
            return;
        }
        localStorage.setItem("dados-tarefas", JSON.stringify(dados));
        console.log(JSON.parse(localStorage.getItem('dados-tarefas')));
    }
    return;
}
