document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('bandeirinhas-container');
    
    function generateBandeirinhas() {
        container.innerHTML = ''; // Limpa antes de gerar
        const width = window.innerWidth;
        // Aproximadamente 50px de espaço por bandeirinha
        const count = Math.floor(width / 50);

        for (let i = 0; i < count; i++) {
            const bandeirinha = document.createElement('div');
            bandeirinha.classList.add('bandeirinha');
            
            // Alternar entre estilos aleatoriamente
            if (Math.random() > 0.5) {
                bandeirinha.classList.add('type-2');
            }

            // Atraso de animação aleatório para não balançarem todas iguais
            const delay = Math.random() * 3;
            bandeirinha.style.animationDelay = `-${delay}s`;
            
            // Duração aleatória para mais naturalidade
            const duration = 2.5 + Math.random();
            bandeirinha.style.animationDuration = `${duration}s`;

            container.appendChild(bandeirinha);
        }
    }

    // Gerar na inicialização
    generateBandeirinhas();

    // Recriar ao redimensionar a janela (com pequeno debounce)
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(generateBandeirinhas, 200);
    });
});
