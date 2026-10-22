const criaPagina = () => {
    const header = document.createElement('header');
    const main = document.createElement('main');
    const article = document.createElement('article');
    const footer = document.createElement('footer');
    document.body.append(header, main, article, footer);

    const formulario = document.createElement('form');
    formulario.id = "formulario";
    let formH3 = document.createElement("h3");
    formH3.textContent = "Dados climáticos de cidades";
    formulario.append(formH3);

    let formLabel = document.createElement('label');
    formLabel.textContent = "Nome da cidade: "
    let formInput = document.createElement("input");
    formInput.type = "text";
    formInput.required = true;
    formInput.name = "cidade";
    formInput.id = "cidade";
    formInput.placeholder = "cidade a ser pesquisada";
    formLabel.append(formInput);
    formulario.append(formLabel);

    let formButton = document.createElement("input");
    formButton.type = "submit";
    formButton.value = "Buscar";
    formButton.name = "formButton";
    formulario.append(formButton);

    main.append(formulario);

    let item = document.createElement('h1');
    item.textContent = "Navegador Meteorológico";
    header.append(item);

    formulario.addEventListener('submit', (e) => {
        e.preventDefault();
        const resultado = buscarCidade(formulario.cidade.value);
        console.log(resultado);
    })
}
const buscarCidade = (nomeCidade) => {
    const resultado = fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${nomeCidade}&count=10&language=en&format=json`)
        .then((resposta) => {
            if (!resposta.ok) {
                throw new Error(`Erro HTTP: ${resposta.status}`);
            };
            return resposta.json();
        })
        .then((dados) => {
            const locais = dados.results || [];

            const ocorrencias = locais.length === 0 ? 'Nenhuma ocorrencia encontrada' : `${locais.length} ocorrencia(s) encontradas(s)`;
            console.log(ocorrencias);
            locais.forEach((local) => {
                const partes = [local.name, local.admin2, local.admin1, local.country].filter(Boolean);
                console.log(`${partes.join(", ")} (lat: ${local.latitude}, lon: ${local.longitude})`);
            });
        })
        .catch((erro) => {
            console.error(erro);
            console.log('ERRO NA BUSCA');
        })
        .finally(() => {
            console.log('todas as promises foram cumpridas');
        });
    console.log(resultado);
    return resultado;
}

criaPagina();


