Gemini Canvas Resizer
Uma extensão para Google Chrome projetada para desenvolvedores que utilizam o Gemini Canvas para criar aplicações web, como o seu projeto de calculadora de anúncios ou o FrotaApp. Esta ferramenta adiciona controles nativos de responsividade diretamente na interface do Gemini, permitindo testar layouts em diferentes breakpoints sem sair da página.

✨ Funcionalidades
Integração Nativa: Adiciona um menu de resoluções diretamente na barra de ferramentas do Gemini, ao lado do botão de console.

Breakpoints Tailwind: Atalhos rápidos para as resoluções que você utiliza no desenvolvimento com React:

Phone: 375px

Tablet (md): 768px

Laptop (lg): 1024px

Desktop (xl): 1280px

Wide (2xl): 1536px

Auto-Zoom Inteligente: Ajusta automaticamente o zoom (scale) do iframe para que resoluções grandes caibam na sua tela atual, garantindo que o layout ative os breakpoints corretos do Tailwind.

Reset Rápido: Retorna ao layout original 100% com um clique.

🚀 Como Instalar (Modo Desenvolvedor)
Como esta ferramenta foi feita para auxiliar o seu workflow de desenvolvimento em React e Vite, você pode instalá-la localmente:

Faça o download ou clone este repositório.

Abra o Google Chrome e acesse chrome://extensions/.

No canto superior direito, ative a chave Modo do desenvolvedor.

Clique no botão Carregar sem compactação.

Selecione a pasta onde você salvou os arquivos deste projeto (incluindo o icon48.png e icon128.png).

Abra o Gemini e a interface de redimensionamento aparecerá automaticamente no Canvas.

🛠️ Tecnologias Utilizadas
JavaScript (ES6+): Lógica de manipulação de DOM e injeção de scripts.

CSS3 Puro: Estilização do menu com efeito de vidro (Glassmorphism) e transições suaves.

Chrome Extension API (Manifest V3): Estrutura moderna para extensões de navegador.

📂 Estrutura do Projeto
manifest.json: Configurações e permissões da extensão.

content.js: Script principal que injeta o menu e gerencia o redimensionamento.

inject.css: Estilos visuais integrados à interface do Gemini.

icon48.png & icon128.png: Ícones da extensão (visíveis no navegador e na loja).

README.md: Documentação do projeto.

📝 Licença
Distribuído sob a licença MIT.