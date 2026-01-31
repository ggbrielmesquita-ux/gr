// --- MENU MOBILE ---
const mobileMenu = document.getElementById('mobile-menu');
const navList = document.querySelector('.nav-list');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        navList.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });
}

// Fechar menu ao clicar em link
document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
        if (mobileMenu) mobileMenu.classList.remove('active');
    });
});

// --- ANIMAÇÃO DE SCROLL (FADE IN) ---
const target = document.querySelectorAll('[data-anime]');
const animationClass = 'animate';

function animeScroll() {
    const windowTop = window.pageYOffset + ((window.innerHeight * 3) / 4);
    
    target.forEach(function(element) {
        if((windowTop) > element.offsetTop) {
            element.classList.add(animationClass);
        }
    });
}

if(target.length) {
    window.addEventListener('scroll', animeScroll);
    animeScroll(); // Trigger inicial
}

// --- CAMISA GIRANDO NO SCROLL (HERO) ---
const shirt = document.querySelector('.floating-shirt');
const glassContainer = document.querySelector('.mockup-glass-container');

window.addEventListener('scroll', () => {
    if (window.innerWidth > 768 && shirt && glassContainer) { 
        const scrollPosition = window.scrollY;
        // Gira a camisa e o vidro levemente ao descer a página
        const rotation = scrollPosition * 0.05; 
        
        shirt.style.transform = `translateZ(50px) rotateY(${rotation}deg)`;
        glassContainer.style.transform = `translateY(${scrollPosition * 0.02}px) rotateX(${rotation * 0.5}deg)`;
    }
});

// --- HEADER TRANSPARENTE -> PRETO ---
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (header) {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
            header.style.padding = '10px 0';
        } else {
            header.style.background = 'rgba(10, 10, 10, 0.8)';
            header.style.padding = '15px 0';
        }
    }
});

// --- LIGHTBOX (CLIQUE NA IMAGEM PARA AMPLIAR) ---
// Cria o elemento do lightbox dinamicamente
const lightbox = document.createElement('div');
lightbox.id = 'lightbox-modal';
lightbox.className = 'lightbox';
lightbox.innerHTML = `
    <span class="lightbox-close">&times;</span>
    <img class="lightbox-image" src="" alt="Ampliada">
`;
document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector('.lightbox-image');
const lightboxClose = lightbox.querySelector('.lightbox-close');

// Adiciona evento em todas as imagens com a classe 'expandable-image'
document.querySelectorAll('.expandable-image').forEach(img => {
    img.addEventListener('click', e => {
        lightbox.classList.add('active');
        lightboxImg.src = e.target.src;
    });
});

// Fechar Lightbox
lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg) {
        lightbox.classList.remove('active');
    }
});

// ------------------------------------------------------------------
// --- O CÓDIGO NOVO VEM AQUI (NO FINAL DE TUDO) ---
// ------------------------------------------------------------------

// --- ANIMAÇÃO DE TEXTO PREMIUM (Letter by Letter) ---
document.addEventListener('DOMContentLoaded', () => {
    const title = document.querySelector('.typewriter-effect');
    
    if (title) {
        const text = title.innerText; // Pega o texto original
        title.innerHTML = ''; // Limpa
        
        // Quebra em palavras primeiro para não quebrar linha no meio da palavra
        const words = text.split(' ');
        
        words.forEach((word, wordIndex) => {
            // Cria um container para a palavra (para manter letras juntas)
            const wordContainer = document.createElement('div');
            wordContainer.style.display = 'inline-block';
            wordContainer.style.whiteSpace = 'nowrap'; // Impede quebra dentro da palavra
            wordContainer.style.margin = '0 8px'; // Espaço entre palavras
            
            // Quebra a palavra em letras
            word.split('').forEach(char => {
                const span = document.createElement('span');
                span.innerText = char;
                wordContainer.appendChild(span);
            });
            
            title.appendChild(wordContainer);
        });

        // Observador para disparar a animação
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Seleciona todos os spans (letras) dentro do título
                    const letters = title.querySelectorAll('span');
                    
                    letters.forEach((letter, index) => {
                        setTimeout(() => {
                            letter.classList.add('visible');
                        }, index * 40); // Velocidade da digitação
                    });
                    
                    observer.unobserve(title);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(title);
    }
});