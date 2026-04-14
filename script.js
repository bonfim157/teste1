const focoSlider = document.getElementById('foco');
const dificuldadeSlider = document.getElementById('dificuldade');
const pacienciaSlider = document.getElementById('paciencia');

const iconContainer = document.getElementById('icon-container');
const langName = document.getElementById('lang-name');
const langType = document.getElementById('lang-type');
const langDesc = document.getElementById('lang-desc');

// SVGs das linguagens (Minimalistas para visualização rápida)
const svgs = {
    python: `<svg viewBox="0 0 118 118" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M58.74 0C28.45 0 25.13 13.06 25.13 13.06v14.15h34.61v4.88H20.57C8.65 32.09 0 40 0 58.74c0 18.73 8 28.2 20.57 28.2h10.37v-15.1S29.43 51 45.1 51h23.04c10.8 0 18.73-8 18.73-18.73v-23C86.87 0 58.74 0 58.74 0zM42.44 9.17a4.58 4.58 0 11-.01 9.16 4.58 4.58 0 01.01-9.16zm54.99 22.06h-10.37v15.1s1.5 19.86-14.17 19.86H49.85C39.05 66.19 31.12 74.2 31.12 85v23c0 9.25 28.13 10 58.74 10 30.29 0 33.61-13.06 33.61-13.06V90.79H88.86v-4.88h38.57C109.35 85.91 118 78 118 59.26c0-18.73-8-28.2-20.57-28.2z" fill="currentColor"/></svg>`,
    javascript: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M3 3h18v18H3V3zm11.75 16.42A3.58 3.58 0 0017.3 18c1.33 0 2.37.5 2.87 2H22c-.62-2.33-2.6-3.8-4.75-3.8-2.6 0-4.66 1.77-4.66 4.16 0 2.84 2.87 3.63 4.25 4.02 1.35.39 1.63.74 1.63 1.25 0 .6-.5.98-1.2.98-.8 0-1.5-.4-1.85-1.2h-1.8c.35 1.55 1.67 2.6 3.65 2.6 2.35 0 3.25-1.4 3.25-2.65 0-2.3-2.58-3.05-4-3.52-1.35-.45-1.78-.85-1.78-1.5 0-.6.5-1 1.25-1zM9.5 20c.5 1.15 1.5 1.5 2.5 1.5 1.8 0 2.8-1 2.8-2v-8h-2v7.5c0 .5-.3 1-1.2 1-.55 0-.95-.25-1.2-.7L9.5 20z" transform="translate(0, -3)"/></svg>`, // Fictional JS path adjusted
    cpp: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M22 10h-3V7h-2v3h-3v2h3v3h2v-3h3v-2zm-10 0H9V7H7v3H4v2h3v3h2v-3h3v-2zm2-4c-4.41 0-8 3.59-8 8s3.59 8 8 8c2.05 0 3.93-.78 5.35-2.07l-1.42-1.42C16.89 19.4 15.53 20 14 20c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.53 0 2.89.6 3.93 1.49l1.42-1.42C17.93 6.78 16.05 6 14 6z"/></svg>`,
    csharp: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><text x="3" y="18" font-family="Arial" font-size="20" font-weight="bold">C#</text></svg>`,
    html: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M4 2l1.6 17.8L12 22l6.4-2.2L20 2H4zM16.9 7.4h-2l-.1-1.4H8.4L8 4h10l-1.1 3.4zM7.5 10l.4 3.4h6.5l-.3 3.6-2.1.8-2.1-.8-.2-1.9H7.6l.3 3.6 4.1 1.4 4.1-1.4.8-8.1H7.5z"/></svg>`,
    rage: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" transform="rotate(45 12 12)"/></svg>`,
    brain: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/><circle cx="12" cy="12" r="3"/></svg>`
};

// Banco de dados de Linguagens
const linguagens = {
    python: {
        nome: "Python",
        cor: "#fbbf24",
        tipo: "O Mago da I.A.",
        desc: "Sintaxe simples e limpa. É a escolha número 1 do mundo para Inteligência Artificial e Dados. Deixa você criar lógicas complexas sem dor de cabeça no código.",
        icone: svgs.python
    },
    javascript: {
        nome: "JavaScript",
        cor: "#fde047",
        tipo: "O Metamorfo Front-end",
        desc: "Está em todo lugar! Roda no navegador, servidores e celulares. Um pouco caótico às vezes, mas é o rei absoluto e incontestável para fazer a web funcionar.",
        icone: svgs.javascript
    },
    html: {
        nome: "HTML / CSS",
        cor: "#f97316",
        tipo: "A Fundação",
        desc: "Não é bem 'linguagem de programação matemática', mas é a linguagem da Internet. A escolha perfeita para resultados rápidos e visuais espetaculares sem tanta lógica profunda.",
        icone: svgs.html
    },
    cpp: {
        nome: "C++",
        cor: "#3b82f6",
        tipo: "O Tanque Pesado",
        desc: "Uma besta enjaulada com ódio. Usada para rodar jogos AAA e sistemas críticos. Exige altíssima dificuldade e MUITA paciência, mas seu código vai ser o mais rápido de todos.",
        icone: svgs.cpp
    },
    csharp: {
        nome: "C# (Unity)",
        cor: "#8b5cf6",
        tipo: "O Criador de Mundos",
        desc: "Se você quer criar os próximos jogos Indie ou Mobile de sucesso usando o motor Unity, essa linguagem da Microsoft é a ferramenta dos sonhos.",
        icone: svgs.csharp
    },
    c: {
        nome: "C Puro",
        cor: "#64748b",
        tipo: "A Matriz",
        desc: "Você está criando uma Inteligência Artificial do extremo zero, sem bibliotecas prontas. Boa sorte reescrevendo blocos de memória manualmente!",
        icone: svgs.brain
    },
    rage: {
        nome: "Erro! Bug Crítico!",
        cor: "#ef4444",
        tipo: "Tela Azul de Fúria",
        desc: "Você quer fazer jogos difíceis ou inteligência artificial... mas NÃO TEM PACIÊNCIA? O universo implodiu. Computador desligando. Você desistiu no primeiro erro de sintaxe.",
        icone: svgs.rage
    }
};

function evaluateChoice() {
    const foco = parseInt(focoSlider.value);
    const dif = parseInt(dificuldadeSlider.value);
    const pac = parseInt(pacienciaSlider.value);

    let selecionada = "python"; // Default

    // Lógica para RAGE QUIT (Sem paciência em coisas difíceis)
    if (dif > 70 && pac < 30) {
        atualizarUI(linguagens.rage);
        return;
    }

    // Foco WEB (0 - 33)
    if (foco <= 33) {
        if (dif < 40) selecionada = "html";
        else selecionada = "javascript";
    }
    // Foco JOGOS (34 - 66)
    else if (foco > 33 && foco <= 66) {
        if (dif > 70 && pac > 60) selecionada = "cpp";
        else selecionada = "csharp";
    }
    // Foco Inteligência Artificial / Dados (67 - 100)
    else {
        if (dif > 85 && pac > 70) selecionada = "c";
        else selecionada = "python";
    }

    atualizarUI(linguagens[selecionada]);
}

function atualizarUI(lang) {
    // Atualizar cor global do CSS (A mágica do CSS Variables)
    document.documentElement.style.setProperty('--accent', lang.cor);

    // Efeito visual no ícone
    iconContainer.style.transform = 'scale(0.8)';
    iconContainer.style.filter = 'drop-shadow(0 0 0 transparent)';
    
    setTimeout(() => {
        // Atualiza conteúdos
        iconContainer.innerHTML = lang.icone;
        langName.textContent = lang.nome;
        langType.textContent = lang.tipo;
        langDesc.textContent = lang.desc;
        
        // Retorna escala
        iconContainer.style.transform = 'scale(1)';
        iconContainer.style.filter = `drop-shadow(0 0 25px ${lang.cor})`;
    }, 250);
}

// Event Listeners (acionam ao mover o slider)
focoSlider.addEventListener('input', evaluateChoice);
dificuldadeSlider.addEventListener('input', evaluateChoice);
pacienciaSlider.addEventListener('input', evaluateChoice);

// Chamada inicial
evaluateChoice();
