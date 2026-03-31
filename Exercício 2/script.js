// --- FUNÇÕES DE TEMPO REAL ---

function atualizarRelogio() {
    const clockElement = document.getElementById('live-clock');
    const agora = new Date();
    
    const dataOpcoes = { day: '2-digit', month: '2-digit', year: 'numeric' };
    const horaOpcoes = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    
    const dataFormatada = agora.toLocaleDateString('pt-BR', dataOpcoes);
    const horaFormatada = agora.toLocaleTimeString('pt-BR', horaOpcoes);
    
    clockElement.innerText = `${dataFormatada} • ${horaFormatada}`;
}

// Inicia o relógio
setInterval(atualizarRelogio, 1000);
atualizarRelogio();

// --- LÓGICA DE CÁLCULO ---

function calcularAumento() {
    const inputSalario = document.getElementById('salarioAtual');
    const salario = parseFloat(inputSalario.value);
    const displayNovo = document.getElementById('displayNovoSalario');
    const infoPercentual = document.getElementById('infoPercentual');

    if (!salario || salario <= 0) {
        inputSalario.classList.add('border-red-400');
        setTimeout(() => inputSalario.classList.remove('border-red-400'), 1500);
        return;
    }

    let percentual = 0;

    // Regras de Reajuste
    if (salario <= 1200) {
        percentual = 16;
    } else if (salario <= 2100) {
        percentual = 13;
    } else if (salario <= 3000) {
        percentual = 10;
    } else {
        percentual = 5;
    }

    const valorAumento = salario * (percentual / 100);
    const novoSalario = salario + valorAumento;

    // Atualiza Display Principal com animação de cor
    displayNovo.innerHTML = `<span class="text-slate-200 font-light">R$</span> ${novoSalario.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    infoPercentual.innerText = `Reajuste aplicado de ${percentual}%`;
    
    displayNovo.classList.add('text-blue-600');
    setTimeout(() => displayNovo.classList.remove('text-blue-600'), 1000);

    adicionarAoHistorico(salario, percentual, novoSalario);
}

function adicionarAoHistorico(base, taxa, final) {
    const corpo = document.getElementById('historicoCorpo');
    const msgVazia = document.getElementById('mensagemVazia');
    
    if (msgVazia) msgVazia.classList.add('hidden');

    const tr = document.createElement('tr');
    tr.className = "hover:bg-slate-50 transition-colors group";
    tr.innerHTML = `
        <td class="py-4 font-mono text-slate-400 text-[11px]">
            R$ ${base.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </td>
        <td class="py-4 text-center">
            <span class="bg-blue-50 text-blue-600 text-[10px] px-2.5 py-1 rounded-full font-bold border border-blue-100">
                ${taxa}%
            </span>
        </td>
        <td class="py-4 text-right font-bold text-slate-700">
            R$ ${final.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </td>
    `;

    corpo.prepend(tr);
}

function limparCampos() {
    document.getElementById('salarioAtual').value = '';
    document.getElementById('displayNovoSalario').innerHTML = '<span class="text-slate-200 font-light">R$</span> 0,00';
    document.getElementById('infoPercentual').innerText = '';
    document.getElementById('salarioAtual').focus();
}

function limparHistorico() {
    if(confirm("Deseja limpar os logs de reajuste?")) {
        document.getElementById('historicoCorpo').innerHTML = '';
        document.getElementById('mensagemVazia').classList.remove('hidden');
        limparCampos();
    }
}