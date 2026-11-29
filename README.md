Link: https://luisgabrielmayer.github.io/Site-P.T.I.C/

🤖 IA tradicional ou generativa? Entenda a diferença

Tutorial digital para os ingressantes de 2027 da Etec Sebrae

📑 Sumário
Sobre o projeto
Capturas de tela
O que você vai encontrar no site
Funcionalidades
Tecnologias
Estrutura de pastas
Como executar
Como publicar no GitHub Pages
Design e decisões de projeto
Acessibilidade e responsividade
Fontes consultadas
Declaração de uso de IA
Autor
Licença e direitos

📘 Sobre o projeto

Este projeto é um tutorial digital em formato de site, feito para a disciplina de P.T.I.C. da Etec Sebrae. O objetivo é explicar, de forma clara e visual, para os estudantes que vão ingressar em 2027:

Tema 1: as diferenças entre a IA tradicional e a IA generativa.
Tema 2: os fundamentos da IA generativa: como ela cria textos, imagens, códigos e outros conteúdos, quais ferramentas existem, benefícios, limitações, riscos e uso ético.

Além do conteúdo técnico, o site traz uma carta escrita pelo autor para quem vai começar o curso no ano que vem e a declaração de uso de IA exigida no trabalho.

🧭 O que você vai encontrar no site
Seção	Conteúdo
Capa	Apresentação, faixa com marcos da IA (1956, 2017, ChatGPT em 2022 e consumo de energia dos data centers)
Tema 1: Diferenças entre as duas IAs	Definições, características e exemplos de cada uma; tabela comparativa; quando usar cada uma; mitos e verdades; linha do tempo da IA (1950 a 2023)
Tema 2: Fundamentos da IA generativa	Como um chatbot escreve (tokens, atenção, probabilidade); abas para texto, imagem, código, áudio e vídeo; ferramentas; benefícios; limitações e riscos em detalhe (alucinações, viés, privacidade e energia)
Ética	Seis atitudes para usar a IA com responsabilidade e um resumo de como Brasil, ONU (UNESCO) e União Europeia tratam o tema
Carta	Carta do autor para quem chega em 2027
Declaração	Declaração de uso de IA, principais mudanças feitas com a ferramenta e lista de fontes
✨ Funcionalidades
🌗 Tema claro e escuro com um clique, que respeita a preferência do sistema
🧭 Menu fixo com destaque da seção em que você está e barra de progresso de leitura
📱 Menu para celular (botão ☰) e botões grandes, fáceis de tocar
🗂️ Abas interativas para "Textos / Imagens / Códigos / Áudio e vídeo"
🎨 Ilustrações originais em SVG: rede neural, fluxos das duas IAs, difusão de imagens e cinco cenas ilustradas
⏳ Linha do tempo da história da IA, com as eras tradicional e generativa em cores diferentes
📊 Tabela comparativa com rolagem lateral no celular
✨ Animações suaves de entrada, desligadas automaticamente para quem prefere menos movimento
🖨️ Estilo de impressão próprio
⬆️ Botão de voltar ao topo
🛠️ Tecnologias
Tecnologia	Uso no projeto
HTML5	Estrutura semântica da página e ilustrações em SVG embutido
CSS3	Layout com Grid e Flexbox, variáveis de cor, tema claro/escuro, abas e menu sem JavaScript, responsividade
JavaScript (puro)	Barra de progresso, destaque do menu e animação de entrada. O site continua funcionando sem ele

Não há bibliotecas, frameworks nem dependências. Não é preciso instalar nada.

📂 Estrutura de pastas
text
tutorial-ia-ingressantes-2027/
├── index.html          # Estrutura e conteúdo da página
├── style.css           # Visual, temas, responsividade e interações em CSS
├── script.js           # Barra de progresso, destaque do menu e animações
├── README.md           # Este arquivo
└── docs/
    └── capturas/       # Imagens usadas neste README
        ├── desktop-escuro.png
        ├── desktop-claro.png
        ├── abas-imagens.png
        └── mobile.png

Os três arquivos index.html, style.css e script.js precisam ficar na mesma pasta, com esses nomes.

▶️ Como executar
Opção 1: abrir direto no navegador
Baixe ou clone o repositório.
Dê dois cliques em index.html.
Opção 2: com o VS Code (recomendado)
Abra a pasta do projeto no VS Code (Arquivo > Abrir Pasta).
Instale a extensão Live Server.
Clique com o botão direito em index.html e escolha Open with Live Server.

Objetivo de aprendizagem: usar uma plataforma de IA generativa para pesquisar, organizar informações e produzir um material digital, avaliando se as informações são confiáveis e aplicando princípios de uso ético e responsável da IA.

🎨 Design e decisões de projeto
Sem imagens externas: todas as ilustrações foram desenhadas do zero em SVG, direto no HTML. Isso evita problemas de direitos autorais, deixa o site leve, funciona offline e adapta as cores ao tema claro ou escuro.
Interações em CSS puro: o tema claro/escuro, as abas e o menu do celular usam input + label e seletores como :checked e :has(). Assim, os botões principais funcionam mesmo se o JavaScript falhar.
Conteúdo sempre visível: o JavaScript só adiciona a animação de entrada. Se ele não carregar, nada fica escondido.
Variáveis CSS: toda a paleta fica em um bloco no início do style.css, o que facilita trocar cores e criar novos temas.
Conteúdo checado: os números, as datas e as informações sobre leis foram comparados com as fontes listadas abaixo. A situação do PL 2338/2023 (marco legal da IA no Brasil) é de novembro de 2026 e pode mudar.

♿ Acessibilidade e responsividade
Layout adaptado a celular, tablet e computador, sem rolagem lateral na página.
Botões com altura mínima de 44 px e contorno visível ao navegar pelo teclado.
Ilustrações com texto alternativo (aria-label) descrevendo cada cena.
Respeito a prefers-color-scheme (tema do sistema) e a prefers-reduced-motion (menos animações).
Uso de áreas seguras (safe-area-inset) em celulares com notch.
Contraste de cores pensado para os dois temas.

Compatibilidade: o projeto usa recursos modernos de CSS, como :has() e color-mix(). Funciona nas versões atuais de Chrome, Edge, Safari e Firefox. Em navegadores muito antigos, o conteúdo continua legível, mas o botão de tema pode não funcionar.

📚 Fontes consultadas

Pesquisa feita em novembro de 2026.

Live Science: 12 momentos marcantes da história da IA
Fórum Econômico Mundial: história da IA em 10 marcos
Universidade do Sul da Flórida: linha do tempo da IA
Scaler: IA tradicional x IA generativa
DataCamp: modelos generativos x discriminativos
DIO: o que é um LLM e como funciona
OpenAI: por que os modelos de linguagem alucinam
IEA: Key Questions on Energy and AI (abril de 2026)
Agência Câmara: comissão especial do PL 2338/2023
Barbieri Advogados: regulamentação da IA no Brasil em 2026
FerramentaBR: situação do PL 2338
ONU News: orientação da UNESCO sobre IA generativa nas escolas.

🤝 Declaração de uso de IA

Neste trabalho usei Claude I.A | Sonnet 5.5 para pesquisar e organizar informações sobre IA tradicional e generativa, criar o design no Figma e depois o site em HTML, CSS e JavaScript, desenhar as ilustrações e corrigir erros de português, e revisei o resultado, pedi ajustes no design e no funcionamento dos botões e conferi se as ilustrações combinavam com o tema, em todas as partes do trabalho, testando cada versão no VS Code, no período de 23/11/2026 a 28/11/2026.

Principais mudanças feitas com a IA

Parte	O que foi feito
Pesquisa	Conteúdo sobre as duas IAs, história, riscos e leis, com lista de fontes
Design	Primeiro uma versão no Figma, depois o site em HTML, CSS e JavaScript, com tema claro e escuro, menu, abas e versão para celular
Ilustrações	Cinco cenas e quatro diagramas desenhados do zero em SVG, no lugar de imagens da internet
Correções	Ilustrações que não combinavam com o texto foram refeitas e algumas afirmações foram ajustadas depois de comparar com as fontes
Carta	O texto é do autor. A IA só corrigiu pontuação e digitação

👤 Autor

Luís Gabriel Mayer Semcovici 1º Ano · Desenvolvimento de Sistemas · Etec Sebrae

GitHub

Professor da disciplina: André Luiz

📄 Licença e direitos

Projeto desenvolvido com fins educacionais para a disciplina de P.T.I.C. da Etec Sebrae.

O texto da carta é de autoria de Luís Gabriel Mayer Semcovici.
As ilustrações em SVG foram criadas para este projeto.
Os links e as informações das fontes pertencem aos seus respectivos autores.
