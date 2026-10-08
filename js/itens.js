import { concluiTarefa, apagaTarefa } from "./script.js";
export const imprimeFiltro = ()=>{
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
export const filtraItens = (filter)=>{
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
export const filtraDados = (dados)=>{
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
            if(campo == 'descricao'){
                return (dado[campo].indexOf(valor)>=0);
            }else{
                return dado[campo] === valor;

            }
        });

    });
    
    console.log(filtrosPreenchidos);
    document.querySelector("#tasks").textContent=""; 

    filtro.forEach(dado =>{
        imprimeItem(dado);
    })



}
export const imprimeInfo = ([dados])=>{
    const div = document.querySelectorAll('article')[1].querySelector('#tasks');
    div.textContent="";
    let contaPendentes = 0;
    let contaConcluidas = 0;
    let contaTotais = 0;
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
                    contaTotais++;
                    contaPendentes++;
                }else{
                    divItem.classList.add('concluida');
                    let excluir = document.createElement('div');
                    let excluirButton = document.createElement('a');
                    excluirButton.textContent="Excluir";
                    excluirButton.href="#";
                    excluir.append(excluirButton);
                    excluir.classList.add('excluir')
                    excluirButton.addEventListener('click', (e)=>{
                        e.preventDefault();
                        apagaTarefa(element);
                    })
                    divItem.append(excluir);
                    contaConcluidas++;
                    contaTotais++;
                }
                
    
                div.append(divItem);
        })
    imprimeAside(contaTotais, contaPendentes, contaConcluidas);
    imprimeGrafico(contaTotais, contaPendentes, contaConcluidas);
}
export const imprimeItem = (element)=>{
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

export const imprimeAside = (totais, pendentes, concluidas)=>{
    if(document.querySelector('aside')){
        document.querySelector('aside').remove();
    }
    const aside = document.createElement('aside');

    let h3 = document.createElement('h3');
    h3.textContent='Estatisticas de conclusao';
    aside.append(h3)

    let div = document.createElement('div');
    let span = document.createElement('span');
    span.textContent="Totais";
    div.append(span);
    span= document.createElement('span');
    span.textContent=totais;
    div.append(span);
    aside.append(div);

    div = document.createElement('div');
    span = document.createElement('span');
    span.textContent="Pendentes";
    div.append(span);
    span = document.createElement('span');
    span.textContent=pendentes;
    div.append(span);
    aside.append(div);

    div = document.createElement('div');
    span = document.createElement('span');
    span.textContent="Concluidas";
    div.append(span);
    span = document.createElement('span');
    span.textContent = concluidas;
    div.append(span);
    aside.append(div);

    div = document.createElement('div');
    span = document.createElement('span');
    span.textContent = "Percentual de conclusao";
    div.append(span);
    span = document.createElement('span');
    span.textContent = ((concluidas / totais) *100).toFixed(0)+"%";
    div.append(span);
    aside.append(div);

    document.body.insertBefore(aside, document.querySelector('footer'));

}
export const imprimeGrafico = (totais, pendentes, concluidas) => {
    const aside = document.querySelector('aside');
    if (!aside) {
        return;
    }

    const grafico = document.createElement('div');
    grafico.id = "grafico";
    document.querySelector('aside').append(grafico);

    const graficoPizza = document.createElement('canvas');
    graficoPizza.id = "graficoPizza";
    graficoPizza.width = 250;
    graficoPizza.height = 250;
    grafico.append(graficoPizza);

    const canvas = document.querySelector("#graficoPizza");
    const ctx = canvas.getContext("2d");

    const porcentagemConcluidas = concluidas / totais;
    const porcentagemPendentes = pendentes / totais;

    const centroX = canvas.width / 2;
    const centroY = canvas.height / 2;
    const raio = 80;

    const anguloInicial = -Math.PI / 2;

    const anguloConcluidas =
        porcentagemConcluidas * 2 * Math.PI;

    const anguloPendentes =
        porcentagemPendentes * 2 * Math.PI;

    // Espessura da rosca
    ctx.lineWidth = 30;

    // Concluídas
    ctx.beginPath();
    ctx.arc(
        centroX,
        centroY,
        raio,
        anguloInicial,
        anguloInicial + anguloConcluidas
    );

    ctx.strokeStyle = "#53b553";
    ctx.stroke();

    // Pendentes
    ctx.beginPath();
    ctx.arc(
        centroX,
        centroY,
        raio,
        anguloInicial + anguloConcluidas,
        anguloInicial + anguloConcluidas + anguloPendentes
    );

    ctx.strokeStyle = "#d75c5c";
    ctx.stroke();


    const legenda = document.createElement("div");
    legenda.id = "legendaGrafico";

    const legendaConcluidas = document.createElement("div");
    legendaConcluidas.classList.add("itemLegenda");

    const corConcluidas = document.createElement("span");
    corConcluidas.classList.add("corLegenda", "corConcluidas");

    const textoConcluidas = document.createElement("span");
    textoConcluidas.textContent = `Concluídas: ${concluidas}`;

    legendaConcluidas.append(corConcluidas, textoConcluidas);


    const legendaPendentes = document.createElement("div");
    legendaPendentes.classList.add("itemLegenda");

    const corPendentes = document.createElement("span");
    corPendentes.classList.add("corLegenda", "corPendentes");

    const textoPendentes = document.createElement("span");
    textoPendentes.textContent = `Pendentes: ${pendentes}`;

    legendaPendentes.append(corPendentes, textoPendentes);

    legenda.append(legendaConcluidas, legendaPendentes);

    grafico.append(legenda);

};
