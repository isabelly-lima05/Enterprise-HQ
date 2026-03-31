// --- FUNÇÕES DE TEMPO REAL ---

function atualizarRelogio() {
    const clockElement = document.getElementById('live-clock');
    const agora = new Date();
    
    // Formatação de data e hora para o padrão brasileiro
    const dataOpcoes = { day: '2-digit', month: '2-digit', year: 'numeric' };
    const horaOpcoes = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    
    const dataFormatada = agora.toLocaleDateString('pt-BR', dataOpcoes);
    const horaFormatada = agora.toLocaleTimeString('pt-BR', horaOpcoes);
    
    clockElement.innerText = `${dataFormatada} • ${horaFormatada}`;
}

// Inicia o intervalo de 1 segundo
setInterval(atualizarRelogio, 1000);
atualizarRelogio();

// --- LÓGICA DE CÁLCULO ---

function calcular() {
    const inputSalario = document.getElementById('salario');
    const inputUteis = document.getElementById('horasUteis');
    const inputFDS = document.getElementById('horasFDS');
    const displayTotal = document.getElementById('displayResultado');

    const salario = parseFloat(inputSalario.value);
    const hUteis = parseFloat(inputUteis.value) || 0;
    const hFDS = parseFloat(inputFDS.value) || 0;

    if (!salario || salario <= 0) {
        inputSalario.classList.add('border-red-500');
        setTimeout(() => inputSalario.classList.remove('border-red-500'), 2000);
        return;
    }

    // Regras de Negócio: Divisor 200 para valor/hora base
    const valorHoraBase = salario / 200;
    const totalUteis = hUteis * (valorHoraBase * 1.5); // +50%
    const totalFDS = hFDS * (valorHoraBase * 2.0);   // +100% (Ajustado conforme padrão CLT comum para FDS)
    const totalGeral = totalUteis + totalFDS;

    // Atualiza Display Principal
    displayTotal.innerHTML = `<span class="text-slate-200 font-light">R$</span> ${totalGeral.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    
    // Feedback visual de sucesso
    displayTotal.classList.add('text-green-500');
    setTimeout(() => displayTotal.classList.remove('text-green-500'), 1000);

    adicionarAoHistorico(hUteis, hFDS, totalGeral);
}

function adicionarAoHistorico(uteis, fds, total) {
    const corpo = document.getElementById('historicoCorpo');
    const msgVazia = document.getElementById('mensagemVazia');
    
    if (msgVazia) msgVazia.classList.add('hidden');

    const agora = new Date();
    const timestamp = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    const tr = document.createElement('tr');
    tr.className = "hover:bg-slate-50 transition-colors group";
    tr.innerHTML = `
        <td class="py-4 font-mono text-[11px] text-slate-400">${timestamp}</td>
        <td class="py-4">
            <div class="text-[10px] font-bold text-slate-800 uppercase tracking-tight">Cálculo Adicional</div>
            <div class="text-[10px] text-slate-400">50%: ${uteis}h | 100%: ${fds}h</div>
        </td>
        <td class="py-4 text-right font-bold text-blue-600">
            + R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </td>
    `;

    corpo.prepend(tr);
}

function limparHistorico() {
    if(confirm("Deseja apagar todos os registros do log?")) {
        document.getElementById('historicoCorpo').innerHTML = '';
        document.getElementById('mensagemVazia').classList.remove('hidden');
        document.getElementById('displayResultado').innerHTML = '<span class="text-slate-200 font-light">R$</span> 0,00';
    }
}

function limparCampos() {
    document.getElementById('salario').value = '';
    document.getElementById('horasUteis').value = '';
    document.getElementById('horasFDS').value = '';
    
    const display = document.getElementById('displayResultado');
    display.innerHTML = '<span class="text-slate-200 font-light">R$</span> 0,00';
    display.classList.remove('text-green-500');
    document.getElementById('salario').focus();
}