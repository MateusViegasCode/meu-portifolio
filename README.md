# Portfólio — Mateus Alves Viegas

Site pessoal estático, sem framework e sem etapa de build. Só HTML, CSS e um
pouco de JavaScript — abre direto no navegador e publica direto no GitHub Pages.

**No ar em:** https://mateusviegas.github.io

## Estrutura

```
.
├── index.html          página inteira
├── css/style.css       estilos
├── js/main.js          animação de extração + revelação no scroll
├── assets/
│   └── curriculo.pdf   arquivo baixado pelo botão do topo
├── .nojekyll           evita o processamento Jekyll do GitHub Pages
└── README.md
```

## Como publicar no GitHub Pages

1. No GitHub, crie um repositório **público** chamado exatamente
   `MateusViegas.github.io` (tem que ser o seu usuário + `.github.io`).
   Não marque "Add a README file".

2. No terminal, dentro desta pasta:

   ```bash
   git init
   git add .
   git commit -m "Portfólio pessoal"
   git branch -M main
   git remote add origin https://github.com/MateusViegas/MateusViegas.github.io.git
   git push -u origin main
   ```

3. No repositório: **Settings → Pages**. Em *Source*, escolha
   **Deploy from a branch**; em *Branch*, `main` e pasta `/ (root)`. Salve.

4. Espere de 1 a 2 minutos e acesse `https://mateusviegas.github.io`.

> Se preferir um repositório com outro nome (ex.: `portfolio`), o site sai em
> `https://mateusviegas.github.io/portfolio/` — funciona igual, todos os
> caminhos aqui são relativos.

Depois disso, todo `git push` para a `main` republica o site sozinho.

## O que revisar antes de publicar

- [ ] `assets/curriculo.pdf` é a versão mais recente do seu currículo.
- [ ] O link do site do Museu (`museu.facom.ufu.br`) está abrindo.
- [ ] Adicionar um segundo projeto — há um bloco comentado reservado para isso
      em `index.html`, na seção **Projetos**.

## Como mexer

- **Textos e seções:** tudo em `index.html`, com comentários marcando cada bloco.
- **Cores e fontes:** as variáveis `--bone`, `--ink`, `--accent` etc. ficam no
  `:root`, no topo do `css/style.css`. Trocar o `--accent` muda o site inteiro.
- **Adicionar projeto:** duplique um `<article class="card">` na seção Projetos.
- **Animações:** `js/main.js`. Quem tiver "reduzir movimento" ligado no sistema
  já vê tudo estático, sem precisar mexer em nada.

## Acessibilidade e compatibilidade

Navegação por teclado com foco visível, link para pular direto ao conteúdo,
contraste alto, layout responsivo até 390 px e conteúdo que continua legível
mesmo se o JavaScript não carregar.
