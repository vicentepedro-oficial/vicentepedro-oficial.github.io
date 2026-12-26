# Site Oficial — Vicente Pedro

Portfólio oficial de **Vicente N. António Pedro** (Vicente Pedro) — Cantor-compositor, produtor musical, ator, escritor, empresário e Técnico de Informática. Fundador da **Sun Drive Pictures**.

## Estrutura do projeto
```text
vicente-pedro-site/
├── index.html               # Página principal completa
├── assets/
│   ├── css/style.css        # Tema escuro cinematográfico responsivo
│   ├── js/main.js           # Menu ecrã inteiro, tradução PT/EN, filtros e formulário
│   └── img/anherc-cover.jpg # Capa oficial do single ANHERC
└── README.md
```

## Personalizar antes de publicar
1. **Email oficial:** abre `assets/js/main.js` e preenche a primeira linha:
   ```js
   contactEmail: 'teuemail@gmail.com',
   ```
2. **Foto oficial (opcional):** quando quiseres adicionar uma foto tua, coloca-a em `assets/img/` (por exemplo, `vicente.jpg`) e avisa ou substitui na secção `#sobre`.

## Como publicar 100% GRATUITAMENTE online
Este site não precisa de servidor pago — funciona em HTML, CSS e JS puros!

### Opção 1 — Vercel (rápido e link limpo)
1. Cria conta grátis em [vercel.com](https://vercel.com) ou liga ao teu GitHub.
2. Envia esta pasta para um repositório GitHub (ex.: `vicentepedro-site`).
3. Importa na Vercel e clica em **Deploy** → ficas com **`https://vicentepedro.vercel.app`** (se disponível) com `https://` grátis!

### Opção 2 — GitHub Pages (grátis para sempre)
1. Cria um repositório público no GitHub chamado **`vicentepedro.github.io`** (usando o teu username).
2. Envia todos os ficheiros desta pasta para a raiz do repositório.
3. Em **Settings → Pages**, ativa a branch `main`.
4. O site fica online em **`https://teu-username.github.io`**.

### Opção 3 — Netlify (mais rápido sem código)
1. Cria conta grátis em [netlify.com](https://netlify.com).
2. Em **Sites → Add new site → Deploy manually**, **arrasta esta pasta inteira** (`vicente-pedro-site`) para o navegador.
3. O site fica logo online com `https://` gratuito e podes mudar o nome do subdomínio para `vicentepedro.netlify.app`!

## Futuro domínio `.com`
Quando um dia quiseres comprar `vicentepedro.com`, basta adicioná-lo nas definições de **Custom Domain** da Vercel, Netlify ou GitHub Pages — sem refazer nada!
