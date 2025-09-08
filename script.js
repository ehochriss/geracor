// Paleta inicial (cores vibrantes)
const initialColors = [
    '#6A11CB', 
    '#2575FC', 
    '#00C6FB', 
    '#20E3B2', 
    '#FCE54D'
];

let selectedColors = [];

// Elementos DOM
const paletteContainer = document.getElementById('palette');
const generateBtn = document.getElementById('generate-btn');

// Carrega a biblioteca tinycolor dinamicamente
function loadTinyColor() {
    return new Promise((resolve) => {
        if (window.tinycolor) return resolve();
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/tinycolor/1.4.2/tinycolor.min.js';
        script.onload = resolve;
        document.head.appendChild(script);
    });
}

// Gerar cor harmonizada
async function generateHarmonizedColor(baseColor) {
    await loadTinyColor();
    const hueVariation = (Math.random() * 60 - 30);
    return tinycolor(baseColor)
        .spin(hueVariation)
        .saturate(Math.random() * 20)
        .lighten(Math.random() * 10)
        .toHexString()
        .toUpperCase();
}

// Renderizar paleta
function renderPalette(colors) {
    paletteContainer.innerHTML = '';
    
    colors.forEach(color => {
        const colorBox = document.createElement('div');
        colorBox.className = 'color-box';
        colorBox.style.backgroundColor = color;
        colorBox.dataset.color = color;
        
        // Verifica se a cor está selecionada
        if (selectedColors.includes(color)) {
            colorBox.classList.add('selected');
        }
        
        colorBox.innerHTML = `
            <span class="color-code">${color}</span>
            <div class="selection-indicator"></div>
        `;
        
        colorBox.addEventListener('click', () => {
            colorBox.classList.toggle('selected');
            updateSelectedColors();
        });
        
        paletteContainer.appendChild(colorBox);
    });
}

// Atualizar cores selecionadas
function updateSelectedColors() {
    selectedColors = Array.from(document.querySelectorAll('.color-box.selected'))
        .map(box => box.dataset.color);
}

// Gerar nova paleta
async function generateNewPalette() {
    let newPalette = [];
    
    if (selectedColors.length > 0) {
        // Para cada cor selecionada, gerar cores harmonizadas
        for (const color of selectedColors) {
            newPalette.push(color);
            const harmonizedColor = await generateHarmonizedColor(color);
            newPalette.push(harmonizedColor);
        }
        
        // Completar com cores aleatórias se necessário
        while (newPalette.length < 5) {
            await loadTinyColor();
            newPalette.push(tinycolor.random().toHexString().toUpperCase());
        }
    } else {
        // Se nenhuma cor selecionada, gerar paleta aleatória
        await loadTinyColor();
        newPalette = Array(5).fill().map(() => 
            tinycolor.random().toHexString().toUpperCase());
    }
    
    renderPalette(newPalette.slice(0, 5));
}

// Evento do botão
generateBtn.addEventListener('click', async () => {
    generateBtn.disabled = true;
    generateBtn.innerHTML = '<span>GERANDO...</span>';
    
    await generateNewPalette();
    
    generateBtn.disabled = false;
    generateBtn.innerHTML = '<span>GERAR NOVA PALETA</span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 0 1-9 9 9 9 0 0 1-9-9 9 9 0 0 1 9-9c.64 0 1.26.06 1.86.18"></path><path d="M16 8l4 4-4 4"></path></svg>';
});
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1420769990847236"
     crossorigin="anonymous"></script>

// Inicialização
renderPalette(initialColors);