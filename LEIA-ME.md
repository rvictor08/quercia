# Adega do Franco — site institucional e catálogo

Site estático completo: HTML + CSS + JavaScript puro.
Sem framework, sem build, sem `npm install`. Abre e funciona.

---

## 1. Como rodar no VS Code

1. Descompacte a pasta `adega-do-franco` onde preferir.
2. Abra a pasta no VS Code (`Arquivo > Abrir Pasta`).
3. Instale a extensão **Live Server** (autor: Ritwick Dey), se ainda não tiver.
4. Clique com o botão direito em `index.html` → **Open with Live Server**.

O site abre em `http://127.0.0.1:5500`.

> **Por que Live Server e não abrir o arquivo direto?**
> Abrindo por duplo clique (`file://`), o navegador bloqueia o carregamento
> das fontes e de alguns recursos. Use sempre um servidor local.

Alternativa sem extensão, pelo terminal dentro da pasta:

```bash
python3 -m http.server 5500
```

E acesse `http://localhost:5500`.

---

## 2. Colocar os links do Mercado Pago

**Este é o arquivo que você vai mexer no dia a dia:**
`assets/js/produtos.js`

### 2.1 Gerar o link no Mercado Pago

Mercado Pago → **Seu negócio** → **Link de pagamento** → **Criar link**.
Preencha nome e valor do produto e copie a URL gerada
(fica parecida com `https://mpago.la/1AbC2dE`).

### 2.2 Colar no produto

Localize o produto no arquivo e cole a URL entre as aspas do campo `pagamento`:

```js
{
  id: "black-label",
  nome: "Johnnie Walker Black Label",
  preco: 179.90,
  pagamento: "https://mpago.la/1AbC2dE",   // ← cole aqui
  estoque: true
}
```

Salve o arquivo e recarregue a página.

**O que acontece:**

| Situação | Comportamento no site |
|---|---|
| `pagamento: ""` (vazio) | Só aparece o botão **Adicionar** ao carrinho |
| `pagamento` preenchido | Aparece também o botão dourado **Comprar agora**, que abre o Mercado Pago em nova aba |

O mesmo link também vira o atalho **"Pagar este item"** dentro do carrinho.

### 2.3 Link para o pedido fechado (opcional)

Se você criar um link genérico de pagamento no Mercado Pago para fechar
carrinhos inteiros, cole em `LOJA.pagamentoCarrinho`, no fim do mesmo arquivo.
O botão **Pagar no Mercado Pago** passa a aparecer no rodapé do carrinho.

Se deixar vazio, o carrinho fecha pelo WhatsApp com o pedido já montado e
itemizado — que é o fluxo mais prático para adega, porque permite confirmar
estoque e frete antes de cobrar.

---

## 3. Mexer no catálogo

Tudo em `assets/js/produtos.js`.

### Mudar preço

```js
preco: 189.90,     // use PONTO como decimal, nunca vírgula
```

### Marcar como esgotado

```js
estoque: false,    // o card mostra "Esgotado" e não deixa adicionar
```

### Adicionar um produto novo

Copie um bloco inteiro `{ ... }`, cole antes do `];` e ajuste os campos:

```js
{
  id: "jack-daniels",                        // sem espaços e sem acento
  nome: "Jack Daniel's Old No. 7",
  secao: "destilados",                       // ver lista SECOES no topo do arquivo
  rotulo: "Whisky americano",
  volume: "1 litro",
  preco: 149.90,
  descricao: "Tennessee whiskey, filtrado em carvão de bordo.",
  imagem: "assets/img/produtos/black-label.svg",
  pagamento: "",
  estoque: true
}
```

> **Atenção:** todo bloco precisa terminar com vírgula, menos o último da lista.

### Trocar a ilustração por foto real

Coloque a foto em `assets/img/produtos/` (fundo transparente, PNG, formato
vertical) e aponte o campo `imagem` para ela:

```js
imagem: "assets/img/produtos/jack-daniels.png",
```

### Criar uma seção nova

No topo do arquivo, na lista `SECOES`:

```js
{ id: "vinhos", nome: "Vinhos" }
```

Depois use `secao: "vinhos"` nos produtos. O filtro e o cabeçalho da
seção aparecem sozinhos, na ordem em que você listou em `SECOES`.

---

## 4. Colocar um vídeo real no topo

O topo do site hoje usa uma animação em CSS: gradientes âmbar em movimento,
facho de luz, partículas douradas e grão de filme. Não depende de arquivo
nenhum e carrega instantaneamente.

Para trocar por um vídeo de verdade:

1. Salve o arquivo como `assets/video/adega.mp4`
   (recomendado: 1920×1080, 10 a 20 segundos, **sem áudio**, abaixo de 5 MB).
2. Abra `index.html`, procure o comentário `TROCAR PELO VÍDEO REAL`
   e **remova** as marcas `<!--` e `-->` que envolvem o bloco `<video>`.

A animação continua rodando atrás como plano de fundo, então se o vídeo
demorar a carregar o topo nunca fica preto.

---

## 5. Dados da loja

Também em `assets/js/produtos.js`, no objeto `LOJA` ao final do arquivo:

```js
whatsapp: "5519993285234",   // só números: 55 + DDD + número
instagram: "https://instagram.com/seuperfil",   // ← trocar
facebook: "https://facebook.com/seuperfil",     // ← trocar
```

O número do WhatsApp alimenta de uma vez: o botão flutuante, os botões
do topo, o link do rodapé e o fechamento do carrinho.

### Horários

```js
horarios: [
  { dia: "Domingo",       abre: 0,           fecha: 20 * 60 },
  { dia: "Segunda-feira", fechado: true },
  { dia: "Terça-feira",   abre: 9 * 60 + 30, fecha: 24 * 60 },
  ...
]
```

Os valores são em minutos desde a meia-noite: `9 * 60 + 30` é 09:30.
A tabela na página e o selo **Aberto agora / Fechado** se atualizam sozinhos
a partir daqui, conferindo o relógio do visitante a cada minuto.

---

## 6. Publicar

### Hospedagem tradicional (cPanel, HostGator, Locaweb)

Envie o **conteúdo** da pasta (não a pasta em si) para `public_html` via FTP.
O `index.html` precisa ficar na raiz.

### Netlify — mais rápido, de graça e com HTTPS

1. Acesse [app.netlify.com/drop](https://app.netlify.com/drop)
2. Arraste a pasta `adega-do-franco` para a área indicada
3. Pronto. Depois é só apontar seu domínio nas configurações do site.

### Vercel ou GitHub Pages

Ambos funcionam sem configuração nenhuma — é um site estático puro.

---

## 7. Estrutura dos arquivos

```
adega-do-franco/
├── index.html                    página única
├── LEIA-ME.md                    este arquivo
└── assets/
    ├── css/
    │   └── style.css             todo o visual, comentado por seção
    ├── js/
    │   ├── produtos.js           ← catálogo e dados da loja
    │   └── app.js                carrinho, filtros, horários, porta de idade
    ├── fontes/                   Anton, Barlow e Playfair embutidas
    ├── img/
    │   ├── logo.png              logo com fundo recortado
    │   └── produtos/             56 ilustrações vetoriais
    └── video/                    (vazia — para o MP4, se quiser)
```

---

## 8. Paleta de cores

Os valores foram extraídos por amostragem de pixels da própria logomarca,
então o site e a marca falam a mesma língua. Ficam todos no topo do
`style.css`, em `:root` — mudou ali, mudou no site inteiro.

| Token | Hex | Onde aparece |
|---|---|---|
| `--noir` | `#0A0908` | fundo principal |
| `--noir-2` | `#121010` | seções alternadas |
| `--noir-3` | `#1B1714` | superfície dos cards |
| `--gold` | `#C9A96A` | acento principal, filetes, molduras |
| `--gold-lit` | `#F2DDAA` | brilho, títulos de preço |
| `--gold-deep` | `#8A6A3F` | sombra do relevo |
| `--bone` | `#F2F0EA` | tipografia |

**Tipografia:** Anton (títulos), Barlow (texto e interface),
Playfair Display itálico (detalhes ornamentais).
As três estão embutidas na pasta `assets/fontes` — o site funciona
sem internet e não depende do Google Fonts.

---

## 9. O que já está funcionando

- Porta de verificação de idade, com a resposta lembrada no navegador
- Catálogo de 56 itens, agrupado pelas 8 seções da loja
- Filtro por seção (Destilados, Cervejas, Ice, Energéticos, Refrigerantes,
  Sucos, Águas e isotônicos, Gelo e descartáveis)
- Carrinho lateral com quantidade, remoção e total, que sobrevive ao F5
- Botão de pagamento por produto (Mercado Pago)
- Fechamento de pedido pelo WhatsApp com a lista já montada
- Selo **Aberto agora / Fechado** calculado em tempo real
- Tabela de horários com o dia de hoje destacado
- Mapa do Google com rota de "Como chegar"
- Botão flutuante do WhatsApp
- Responsivo até 360 px de largura
- Animações desligadas para quem usa "reduzir movimento" no sistema
- Navegação por teclado com foco visível
- Dados estruturados Schema.org (`LiquorStore`) para o Google

---

## 10. Pontos de atenção

**Preços.** Os valores no catálogo são estimativas de mercado que usei como
ponto de partida. Revise um por um antes de publicar.

**Itens marcados `// CONFERIR`.** São 12 produtos que montei a partir da sua
lista mas não consegui confirmar com certeza — os que você mesmo marcou como
"não identificado" nas fotos, mais alguns onde o nome comercial exato ficou
em dúvida. Procure por `CONFERIR` no `produtos.js` e revise nome, volume e
preço de cada um. Se algum não existir na loja, apague o bloco inteiro.

**Marcas repetidas.** "Antarctica" e "Original" viraram dois produtos
separados porque apareceram assim na sua lista. Se for o mesmo item na
prateleira, apague um dos dois.

**Ilustrações, não fotos.** Não recebi fotos da adega — só a lista de texto.
As 56 imagens são vetores que desenhei em 13 formatos de embalagem
(garrafa de whisky, gin, vodka, licor, long neck, lata, latão de energético,
PET 2L, garrafinha, garrafão, caixinha de suco, pilha de copos e bloco de
gelo), cada uma com a cor do produto real. Elas mantêm a identidade
preto-e-dourado e nunca ficam desatualizadas — mas foto real converte mais.
O item 3 explica como trocar.

**Redes sociais.** Os links de Instagram e Facebook estão apontando para as
páginas iniciais. Troque pelos perfis reais antes de publicar.

**Aviso legal.** O rodapé e a porta de idade já trazem os avisos de venda
proibida para menores de 18 anos. Não remova.
