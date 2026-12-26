
document.getElementById("ano").textContent =
    new Date().getFullYear();

const perguntas = [
    {
        pergunta: "O que é phishing?",
        alternativas: [
            "Um tipo de computador",
            "Uma tentativa de roubar informações por meio de mensagens falsas",
            "Um programa de edição"
        ],
        correta: 1
    },
    {
        pergunta: "O que fazer ao receber um link suspeito?",
        alternativas: [
            "Clicar imediatamente",
            "Enviar para amigos",
            "Verificar a origem antes de abrir"
        ],
        correta: 2
    },
    {
        pergunta: "Para que serve a verificação em duas etapas?",
        alternativas: [
            "Adicionar proteção à conta",
            "Deixar a internet mais rápida",
            "Apagar arquivos"
        ],
        correta: 0
    },
    {
        pergunta: "Você deve compartilhar seu código de verificação?",
        alternativas: [
            "Sim, com qualquer pessoa",
            "Somente com desconhecidos",
            "Não, ele deve ser mantido em segredo"
        ],
        correta: 2
    },
    {
        pergunta: "Antes de fazer um Pix, o que é importante?",
        alternativas: [
            "Conferir o destinatário",
            "Enviar sem verificar",
            "Acreditar em qualquer mensagem"
        ],
        correta: 0
    }
];

let numeroPergunta = 0;
let pontuacao = 0;

const perguntaElemento = document.getElementById("pergunta");
const alternativasElemento = document.getElementById("alternativas");
const resultadoElemento = document.getElementById("resultado");
const proximaBotao = document.getElementById("proxima");

function mostrarPergunta() {
    const atual = perguntas[numeroPergunta];

    perguntaElemento.textContent = atual.pergunta;
    alternativasElemento.innerHTML = "";
    resultadoElemento.textContent = "";
    proximaBotao.hidden = true;

    atual.alternativas.forEach((alternativa, indice) => {
        const botao = document.createElement("button");

        botao.textContent = alternativa;

        botao.addEventListener("click", function () {
            verificarResposta(indice);
        });

        alternativasElemento.appendChild(botao);
    });
}

function verificarResposta(escolha) {
    const atual = perguntas[numeroPergunta];
    const botoes = alternativasElemento.querySelectorAll("button");

    botoes.forEach(botao => {
        botao.disabled = true;
    });

    if (escolha === atual.correta) {
        resultadoElemento.textContent = "Correto! Muito bem.";
        pontuacao++;
    } else {
        resultadoElemento.textContent =
            "Resposta incorreta. A resposta certa é: " +
            atual.alternativas[atual.correta];
    }

    if (numeroPergunta === perguntas.length - 1) {
        proximaBotao.textContent = "Ver resultado";
    } else {
        proximaBotao.textContent = "Próxima pergunta";
    }

    proximaBotao.hidden = false;
}

proximaBotao.addEventListener("click", function () {
    numeroPergunta++;

    if (numeroPergunta < perguntas.length) {
        mostrarPergunta();
    } else {
        perguntaElemento.textContent =
            "Você acertou " + pontuacao + " de " + perguntas.length + " perguntas!";

        alternativasElemento.innerHTML = "";
        resultadoElemento.textContent = "Obrigado por participar!";
        proximaBotao.textContent = "Refazer quiz";

        proximaBotao.onclick = reiniciarQuiz;
    }
});

function reiniciarQuiz() {
    numeroPergunta = 0;
    pontuacao = 0;
    proximaBotao.onclick = null;
    mostrarPergunta();
}

mostrarPergunta();
