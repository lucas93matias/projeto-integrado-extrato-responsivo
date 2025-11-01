// Espera o HTML carregar completamente
document.addEventListener('DOMContentLoaded', function() {

    // Pega todos os itens da lista de transações
    const transacoes = document.querySelectorAll('#lista-transacoes li');

    // REQUISITO: Destaque transações acima de R$ 5.000
    // Itera (passa por) cada item da lista
    transacoes.forEach(function(item) {
        
        // Pega o valor do atributo 'data-valor' que colocamos no HTML
        const valor = parseFloat(item.dataset.valor);
        
        // Verifica a regra de negócio
        if (valor > 5000) {
            // Adiciona a classe CSS de destaque
            item.classList.add('transacao-alta');
        }
    });
    
});