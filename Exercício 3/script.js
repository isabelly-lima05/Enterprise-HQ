// --- SISTEMA DE TEMPO REAL ---

function atualizarRelogio() {
    const clockElement = document.getElementById('live-clock');
    const agora = new Date();
    
    const dataOpcoes = { day: '2-digit', month: '2-digit', year: 'numeric' };
    const horaOpcoes = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    
    const dataFormatada = agora.toLocaleDateString('pt-BR', dataOpcoes);
    const horaFormatada = agora.toLocaleTimeString('pt-BR', horaOpcoes);
    
    clockElement.innerText = `${dataFormatada} • ${horaFormatada}`;
}

// Inicia o relógio imediatamente e define intervalo
setInterval(atualizarRelogio, 1000);
atualizarRelogio();

// --- LÓGICA DE TRANSPORTE ---

function calcularTransporte() {
    const inputQtd = document.getElementById('qtdFuncionarios');
    const inputDias = document.getElementById('diasUteis');
    const displayCusto = document.getElementById('displayCusto');

    const qtd = parseInt(inputQtd.value);
    const dias = parseInt(inputDias.value);

    if (!qtd || !dias || qtd <= 0 || dias <= 0) {
        inputQtd.classList.add('border-red-400');
        inputDias.classList.add('border-red-400');
        setTimeout(() => {
            inputQtd.classList.remove('border-red-400');
            inputDias.classList.remove('border-red-400');
        }, 1500);
        return;
    }

    let valorPorPessoa = 0;

    // Regras de Negócio baseadas no volume
    if (qtd <= 49) {
        valorPorPessoa = 4.50;
    } else if (qtd <= 99) {
        valorPorPessoa = 4.10;
    } else if (qtd <= 149) {
        valorPorPessoa = 3.80;
    } else {
        valorPorPessoa = 3.60;
    }

    const totalMensal = (qtd * valorPorPessoa) * dias;

    // Atualiza Display Principal com formatação BR
    displayCusto.innerHTML = `<span class="text-slate-200 font-light">R$</span> ${totalMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    
    // Feedback visual
    displayCusto.classList.add('text-blue-600');
    setTimeout(() => displayCusto.classList.remove('text-blue-600'), 800);

    adicionarAoHistorico(qtd, valorPorPessoa, totalMensal);
}

function adicionarAoHistorico(qtd, diaria, total) {
    const corpo = document.getElementById('historicoCorpo');
    const msgVazia = document.getElementById('mensagemVazia');
    
    if (msgVazia) msgVazia.classList.add('hidden');

    const tr = document.createElement('tr');
    tr.className = "hover:bg-slate-50 transition-colors group";
    tr.innerHTML = `
        <td class="py-4">
            <span class="text-[11px] font-bold text-slate-800 uppercase tracking-tight">${qtd} Colaboradores</span>
        </td>
        <td class="py-4 text-center">
            <span class="bg-blue-50 text-blue-600 text-[10px] px-2.5 py-1 rounded-full font-bold border border-blue-100">
                R$ ${diaria.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
        </td>
        <td class="py-4 text-right font-bold text-slate-700">
            R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </td>
    `;

    corpo.prepend(tr);
}

function limparCampos() {
    document.getElementById('qtdFuncionarios').value = '';
    document.getElementById('diasUteis').value = '';
    document.getElementById('displayCusto').innerHTML = '<span class="text-slate-200 font-light">R$</span> 0,00';
    document.getElementById('qtdFuncionarios').focus();
}

function limparHistorico() {
    if(confirm("Deseja apagar permanentemente o histórico logístico?")) {
        document.getElementById('historicoCorpo').innerHTML = '';
        document.getElementById('mensagemVazia').classList.remove('hidden');
        limparCampos();
    }
}