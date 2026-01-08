// Máscara de Telefone
const inputTel = document.getElementById('telefone');

inputTel.addEventListener('keyup', (e) => {
    let valor = e.target.value.replace(/\D/g, ""); // Remove tudo que não é número
    valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2"); // Coloca parênteses
    valor = valor.replace(/(\d)(\d{4})$/, "$1-$2");    // Coloca o hífen
    e.target.value = valor;
});

// Envio para o WhatsApp
document.getElementById('contatoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const tel = document.getElementById('telefone').value;
    const servico = document.getElementById('servico').value;
    const msg = document.getElementById('mensagem').value;

    // Substitua pelo SEU número de WhatsApp abaixo
    const seuNumero = "5521995901577"; 
    
    const textoWeb = `Olá, meu nome é ${nome}. Preciso de um orçamento para ${servico}. Detalhes: ${msg}`;
    const url = `https://wa.me/${seuNumero}?text=${encodeURIComponent(textoWeb)}`;
    
    window.open(url, '_blank');
});
