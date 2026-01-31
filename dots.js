const canvas = document.getElementById('dots-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let dots = [];
const gridSize = 30; // Distância entre os pontos
const dotBaseSize = 1.5; // Tamanho base do ponto
const mouseRadius = 150; // Raio de influência do mouse
let mouse = { x: -1000, y: -1000 };

// Configuração de cores (baseado no seu tema dark)
const dotColor = 'rgba(255, 255, 255, 0.15)';
const dotActiveColor = 'rgba(138, 43, 226, 0.8)'; // Roxo ao passar o mouse

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initDots();
}

function initDots() {
    dots = [];
    for (let x = 0; x < width; x += gridSize) {
        for (let y = 0; y < height; y += gridSize) {
            dots.push({
                x: x,
                y: y,
                baseX: x,
                baseY: y,
                size: dotBaseSize,
                color: dotColor
            });
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    
    dots.forEach(dot => {
        // Distância do mouse
        const dx = mouse.x - dot.x;
        const dy = mouse.y - dot.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        let size = dotBaseSize;
        let color = dotColor;

        if (distance < mouseRadius) {
            // Aumenta o tamanho e muda a cor se estiver perto do mouse
            const scale = 1 - (distance / mouseRadius);
            size = dotBaseSize + (scale * 3); // Pontos crescem até +3px
            color = dotActiveColor;
            
            // Leve movimento de afastamento (opcional, para dar mais vida)
            /* const angle = Math.atan2(dy, dx);
            const force = (mouseRadius - distance) / mouseRadius;
            const moveX = Math.cos(angle) * force * 2;
            const moveY = Math.sin(angle) * force * 2;
            dot.x -= moveX;
            dot.y -= moveY; 
            */
        } else {
            // Volta suavemente para a posição original
            /*
            if (dot.x !== dot.baseX) dot.x += (dot.baseX - dot.x) * 0.1;
            if (dot.y !== dot.baseY) dot.y += (dot.baseY - dot.y) * 0.1;
            */
        }

        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.arc(dot.x, dot.y, size, 0, Math.PI * 2);
        ctx.fill();
    });

    requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);
window.addEventListener('mousemove', (e) => {
    // Ajusta coordenadas do mouse baseado no scroll se necessário, 
    // mas para background fixo clientX/Y costuma funcionar bem
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// Inicialização
resize();
animate();