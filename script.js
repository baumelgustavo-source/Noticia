// Aguarda o carregamento do documento
document.addEventListener('DOMContentLoaded', () => {
    
    // Insere a data atual de forma dinâmica na notícia
    const campoData = document.getElementById('data-total' || 'data-atual');
    const dataAtual = new Date();
    const opcoesData = { year: 'numeric', month: 'long', day: 'numeric' };
    campoData.textContent = dataAtual.toLocaleDateString('pt-BR', opcoesData);

    // Sistema simples de interação (Botão Curtir)
    let curtidas = 0;
    const btnCurtir = document.getElementById('btn-curtir');
    const contador = document.getElementById('contador-curtidas');

    btnCurtir.addEventListener('click', () => {
        curtidas++;
        contador.textContent = curtidas;
        
        // Efeito visual rápido ao clicar
        btnCurtir.style.transform = 'scale(1.05)';
        setTimeout(() => {
            btnCurtir.style.transform = 'scale(1)';
        }, 100);
    });
});