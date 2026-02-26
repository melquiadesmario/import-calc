async function obterCotacoes() {
    const url = 'https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL';
    
    try {
        // O 'await' diz: "Espere a resposta chegar antes de ir para a próxima linha"
        const resposta = await fetch(url);
        const dados = await resposta.json();

        const moedaSelecionada = document.getElementById('currencySelect').value; // USD ou EUR

        // Lógica para escolher a cotação certa baseada no select
        let cotacaoUsada = 0;
        if (moedaSelecionada === 'USD') {
            cotacaoUsada = parseFloat(dados.USDBRL.bid);
        } else {
            cotacaoUsada = parseFloat(dados.EURBRL.bid);
        }
        
        mostrarResultado(parseFloat(cotacaoUsada), parseFloat(document.getElementById('inputValue').value), parseFloat(document.getElementById('input-imposto').value));

        return dados;
    } catch (erro) {
        console.error("Erro ao buscar a cotação: ", erro);
        alert("Não foi possível obter os preços agora.");
    }
}

function fecharModal(btn) {
    const overlay = btn.closest('.overlay'); overlay.remove();
}

function mostrarResultado(cotacao, valorInsumo, imposto) {
    const valorConvertido = valorInsumo * cotacao;
    const valorComImposto = valorConvertido * (1 + imposto / 100);
    
    // cria overlay + card
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <button class="close-btn" onclick="fecharModal(this)">×</button> <h1>RESULTADO</h1>
        <div class="card-content">
            <label>Cotação atual:</label>
            <h2>R$ ${cotacao.toFixed(2)}</h2>
            <label>Valor convertido:</label>
            <h2>R$ ${valorConvertido.toFixed(2)}</h2>
            <label>Valor com imposto:</label>
            <h2>R$ ${valorComImposto.toFixed(2)}</h2>
        </div>
    `;
    overlay.appendChild(card); document.body.appendChild(overlay);
}