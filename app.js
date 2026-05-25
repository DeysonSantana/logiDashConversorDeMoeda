// --- SELEÇÃO DE ELEMENTOS DO DOM ---
const formConversor = document.querySelector('#form-conversor');
const resultadoContainer = document.querySelector('#resultado-container');
const valorConvertidoH3 = document.querySelector('#valor-convertido');

// --- REQUISITO TÉCNICO: Objeto com as taxas de câmbio fixas ---
// Valores de referência aproximados (R$ por 1 unidade da moeda estrangeira)
const taxasDeCambio = {
    USD: 5.15, // 1 Dólar = R$ 5.15
    EUR: 5.55, // 1 Euro = R$ 5.55
    GBP: 6.50  // 1 Libra = R$ 6.50
};

// --- REQUISITO TÉCNICO: Função para formatação monetária internacional ---
function formatarMoedaExtrangeira(valor, codigoMoeda) {
    // Mapeia o código da moeda para a localidade correta de formatação visual
    const localidades = {
        USD: 'en-US',
        EUR: 'de-DE',
        GBP: 'en-GB'
    };

    const localidade = localidades[codigoMoeda] || 'en-US';

    return new Intl.NumberFormat(localidade, {
        style: 'currency',
        currency: codigoMoeda
    }).format(valor);
}

// --- ESCUTADOR DE EVENTO (SUBMIT) ---
formConversor.addEventListener('submit', (event) => {
    // Impede a página de atualizar/recarregar no envio do formulário
    event.preventDefault();

    // REQUISITO TÉCNICO: Captura e conversão explícita usando Number()
    const valorReais = Number(document.querySelector('#valor-reais').value);
    const moedaDestino = document.querySelector('#moeda-destino').value;

    // Validação de segurança básica
    if (isNaN(valorReais) || valorReais <= 0) {
        alert("Por favor, digite um valor válido maior do que zero.");
        return;
    }

    // --- REQUISITO TÉCNICO: Cálculos matemáticos básicos ---
    // Pegamos o valor em Reais e dividimos pela taxa correspondente da moeda escolhida
    const taxaAplicada = taxasDeCambio[moedaDestino];
    const resultadoBruto = valorReais / taxaAplicada;

    // REQUISITO TÉCNICO: Uso de .toFixed(2) para garantir duas casas decimais
    // (O toFixed transforma em string, útil para checagem rápida no console)
    console.log(`Cálculo Bruto String: ${resultadoBruto.toFixed(2)}`);

    // Processamento da formatação visual para a interface
    const resultadoFormatado = formatarMoedaExtrangeira(resultadoBruto, moedaDestino);

    // --- MANIPULAÇÃO DO DOM: Exibir o resultado na tela ---
    valorConvertidoH3.innerText = resultadoFormatado;
    
    // Remove a classe 'hidden' do CSS para fazer o bloco do resultado aparecer suavemente
    resultadoContainer.classList.remove('hidden');
});