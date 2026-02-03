<div align="center">

<img src="icon48.png" alt="Gemini Canvas Resizer Logo" width="80" height="80">

# Gemini Canvas Resizer

### Teste layouts responsivos diretamente no Gemini Canvas

[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.google.com/chrome/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-green?style=for-the-badge)](https://developer.chrome.com/docs/extensions/mv3/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

</div>

---

## 📖 Sobre o Projeto

Uma extensão para **Google Chrome** projetada para desenvolvedores que utilizam o **Gemini Canvas** para criar aplicações web. Esta ferramenta adiciona controles nativos de responsividade diretamente na interface do Gemini, permitindo testar layouts em diferentes breakpoints sem sair da página.

> 💡 **Ideal para:** Desenvolvedores React, projetos Vite, e qualquer aplicação que use Tailwind CSS

---

## ✨ Funcionalidades

<table>
<tr>
<td width="50%">

### 🎯 Integração Nativa
Adiciona um menu de resoluções diretamente na barra de ferramentas do Gemini, ao lado do botão de console.

</td>
<td width="50%">

### 📱 Breakpoints Tailwind
Atalhos rápidos para as resoluções mais comuns no desenvolvimento com React.

</td>
</tr>
<tr>
<td width="50%">

### 🔍 Auto-Zoom Inteligente
Ajusta automaticamente o zoom (scale) do iframe para que resoluções grandes caibam na sua tela atual.

</td>
<td width="50%">

### ⚡ Reset Rápido
Retorna ao layout original 100% com um único clique.

</td>
</tr>
</table>

### 📐 Resoluções Disponíveis

| Dispositivo | Breakpoint | Largura |
|-------------|------------|---------|
| 📱 Phone | `default` | 375px |
| 📱 Tablet | `md` | 768px |
| 💻 Laptop | `lg` | 1024px |
| 🖥️ Desktop | `xl` | 1280px |
| 🖥️ Wide | `2xl` | 1536px |

---

## 🚀 Instalação

### Modo Desenvolvedor

1. **Clone o repositório**
   ```bash
   git clone https://github.com/seu-usuario/gemini-canvas-resizer.git
   cd gemini-canvas-resizer
   ```

2. **Abra o Chrome Extensions**
   - Navegue até `chrome://extensions/`
   - Ou acesse via Menu → Mais ferramentas → Extensões

3. **Ative o Modo Desenvolvedor**
   - No canto superior direito, ative a chave **"Modo do desenvolvedor"**

4. **Carregue a extensão**
   - Clique em **"Carregar sem compactação"**
   - Selecione a pasta do projeto

5. **Pronto!** 🎉
   - Abra o [Gemini](https://gemini.google.com) e a interface de redimensionamento aparecerá automaticamente no Canvas

---

## 🛠️ Tecnologias Utilizadas

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Chrome](https://img.shields.io/badge/Chrome_API-Manifest_V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)

</div>

- **JavaScript (ES6+):** Lógica de manipulação de DOM e injeção de scripts
- **CSS3 Puro:** Estilização com efeito de vidro (Glassmorphism) e transições suaves
- **Chrome Extension API (Manifest V3):** Estrutura moderna para extensões de navegador

---

## 📂 Estrutura do Projeto

```
gemini-canvas-resizer/
├── 📄 manifest.json       # Configurações e permissões da extensão
├── 📜 content.js          # Script principal de injeção e redimensionamento
├── 🎨 inject.css          # Estilos visuais integrados ao Gemini
├── 🖼️ icon48.png          # Ícone 48x48px
├── 🖼️ icon128.png         # Ícone 128x128px
└── 📖 README.md           # Documentação do projeto
```

---

## 💡 Casos de Uso

- ✅ Testar responsividade de aplicações React desenvolvidas no Gemini Canvas
- ✅ Validar breakpoints do Tailwind CSS em tempo real
- ✅ Desenvolver layouts mobile-first sem ferramentas externas
- ✅ Acelerar o workflow de desenvolvimento front-end

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

---

## 📝 Licença

Distribuído sob a licença **MIT**. Veja `LICENSE` para mais informações.

---

<div align="center">

**Feito com ❤️ para desenvolvedores que usam Gemini Canvas**

⭐ Se este projeto foi útil, considere dar uma estrela!

</div>