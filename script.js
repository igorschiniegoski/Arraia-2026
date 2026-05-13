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

    // --- Contador Regressivo ---
    const eventDate = new Date('2026-07-11T18:00:00').getTime();
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eventDate - now;

        if (distance < 0) {
            document.getElementById('countdown').innerHTML = '<h3 style="color: var(--secondary-color);">A festa começou! 🔥</h3>';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = String(days).padStart(2, '0');
        document.getElementById('hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
        document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    // --- Efeito de Fundo Estrelado ---
    function initStars() {
        const starsContainer = document.getElementById('stars');
        if (!starsContainer) return;
        
        let shadows = '';
        const numStars = Math.floor(window.innerWidth / 5); // Responsivo
        
        for(let i = 0; i < numStars; i++) {
            const x = Math.floor(Math.random() * window.innerWidth);
            const y = Math.floor(Math.random() * window.innerHeight * 2); // Mais estrelas pra baixo pra quando rolar
            shadows += `${x}px ${y}px rgba(255, 255, 255, ${Math.random() * 0.8 + 0.2}), `;
        }
        
        shadows = shadows.slice(0, -2);
        starsContainer.style.boxShadow = shadows;
        starsContainer.style.width = '2px';
        starsContainer.style.height = '2px';
        starsContainer.style.borderRadius = '50%';
    }
    
    initStars();

    // --- Balões Subindo ---
    const baloesContainer = document.getElementById('baloes-container');
    const baloesEmojis = ['🏮', '🎈', '🏮']; 
    
    function createBalao() {
        if (!baloesContainer) return;
        
        const balao = document.createElement('div');
        balao.classList.add('balao');
        balao.innerText = baloesEmojis[Math.floor(Math.random() * baloesEmojis.length)];
        
        balao.style.left = Math.random() * 95 + 'vw';
        
        const duration = 12 + Math.random() * 8;
        balao.style.animationDuration = duration + 's';
        
        // Tamanho aleatório
        const scale = 0.8 + Math.random() * 0.6;
        balao.style.transform = `scale(${scale})`;
        
        baloesContainer.appendChild(balao);
        
        setTimeout(() => {
            balao.remove();
        }, duration * 1000);
    }

    setInterval(createBalao, 3500);
    createBalao(); // Cria um já no início
});
