function  gerarTicket() {
    const nomeRaw = document.getElementById("input-nome").value;
    const nomeLimpo = nomeRaw.toUpperCase().trim();
    const primeiroNome = nomeLimpo.split(" ")[0];
    const ultimoNome = nomeLimpo.split(" ")[nomeLimpo.lenght - 1];

    // Instaciar objeto
    const dataAtual = new Date();
    const dataPrazo = new Date();
    dataPrazo.setDate(dataAtual.getDate() + 7);

    document.getElementById('out-nome').innerText = nomeLimpo
    document.getElementById('out-data').innerText = dataAtual.toLocaleDateString('pt-BR');
    document.getElementById('out-prazo').innerText = dataPrazo.toLocaleDateString('pt-BR');

    document.getElementById('ticket-resultado').style.display = 'block';


}