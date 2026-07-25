/* ==========================================================================
   ADEGA DO FRANCO — CATÁLOGO DE PRODUTOS
   --------------------------------------------------------------------------
   >>> É AQUI QUE VOCÊ MEXE NO DIA A DIA. <<<

   Para cada produto:
     preco     — número em reais. Use PONTO como decimal (189.90), nunca vírgula.
     pagamento — cole aqui o link do Mercado Pago do produto, entre as aspas.
                 Vazio ("") = só aparece o botão "Adicionar" ao carrinho.
                 Preenchido = aparece também o botão dourado "Comprar agora".
     estoque   — false faz o produto aparecer como esgotado.

   Como gerar o link no Mercado Pago:
     Seu negócio > Link de pagamento > Criar link > copiar a URL (https://mpago.la/...)

   PRODUTOS MARCADOS COM "// CONFERIR" são itens que não consegui confirmar
   com certeza a partir da sua lista. Revise nome, volume e preço antes de publicar.
   ========================================================================== */

/* Seções da loja — a ordem aqui define a ordem no site e nos filtros. */
const SECOES = [
  { id: "destilados", nome: "Destilados" },
  { id: "cervejas", nome: "Cervejas" },
  { id: "ice", nome: "Ice" },
  { id: "energeticos", nome: "Energéticos" },
  { id: "refrigerantes", nome: "Refrigerantes" },
  { id: "sucos", nome: "Sucos" },
  { id: "aguas", nome: "Águas e isotônicos" },
  { id: "diversos", nome: "Gelo e descartáveis" }
];

/* Filtros exibidos acima da prateleira. */
const CATEGORIAS = [{ id: "todos", nome: "Tudo" }].concat(SECOES);

const PRODUTOS = [

  /* ===== DESTILADOS ========================================================== */
  {
    id: "black-label",
    nome: "Johnnie Walker Black Label",
    secao: "destilados",
    rotulo: "Whisky escocês",
    volume: "1 litro",
    preco: 179.90,
    descricao: "Blend de 12 anos. Defumado, encorpado, o clássico da casa.",
    imagem: "assets/img/produtos/black-label.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "red-label",
    nome: "Johnnie Walker Red Label",
    secao: "destilados",
    rotulo: "Whisky escocês",
    volume: "1 litro",
    preco: 89.90,
    descricao: "Vivo e picante. Feito para drinks longos e gelo abundante.",
    imagem: "assets/img/produtos/red-label.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "gold-label",
    nome: "Johnnie Walker Gold Label",
    secao: "destilados",
    rotulo: "Whisky escocês",
    volume: "750 ml",
    preco: 299.90,
    descricao: "Reserve. Aveludado e cremoso — sirva quase congelado.",
    imagem: "assets/img/produtos/gold-label.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "ballantines",
    nome: "Ballantine's Finest",
    secao: "destilados",
    rotulo: "Whisky escocês",
    volume: "1 litro",
    preco: 79.90,
    descricao: "Blend suave e floral. Entra fácil com gelo e água com gás.",
    imagem: "assets/img/produtos/ballantines.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "tanqueray",
    nome: "Tanqueray London Dry",
    secao: "destilados",
    rotulo: "Gin importado",
    volume: "750 ml",
    preco: 139.90,
    descricao: "Quatro botânicos, zimbro no comando. O gin de tônica por excelência.",
    imagem: "assets/img/produtos/tanqueray.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "beefeater",
    nome: "Beefeater London Dry",
    secao: "destilados",
    rotulo: "Gin importado",
    volume: "750 ml",
    preco: 109.90,
    descricao: "Cítrico e direto. Segura bem em drinks com frutas e ervas.",
    imagem: "assets/img/produtos/beefeater.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "absolut",
    nome: "Absolut Vodka",
    secao: "destilados",
    rotulo: "Vodka importada",
    volume: "1 litro",
    preco: 89.90,
    descricao: "Sueca, destilada em grão. Neutra o suficiente para qualquer receita.",
    imagem: "assets/img/produtos/absolut.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "ballena",
    nome: "Vodka Ballena",
    secao: "destilados",
    rotulo: "Vodka nacional",
    volume: "1 litro",
    preco: 34.90,
    descricao: "Custo-benefício da casa. Boa para batidas e caipivodka.",
    imagem: "assets/img/produtos/ballena.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "mansao-maromba",   // CONFERIR
    nome: "Mansão Maromba",
    secao: "destilados",
    rotulo: "Destilado",
    volume: "1 litro",
    preco: 79.90,
    descricao: "Garrafa preta, presença de sobra. O pedido da galera na sexta.",
    imagem: "assets/img/produtos/mansao-maromba.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "licor",   // CONFERIR
    nome: "Licor Cremoso",
    secao: "destilados",
    rotulo: "Licor",
    volume: "750 ml",
    preco: 69.90,
    descricao: "Doce e aveludado. Puro com gelo ou por cima do café.",
    imagem: "assets/img/produtos/licor.svg",
    pagamento: "",
    estoque: true
  },

  /* ===== CERVEJAS ============================================================ */
  {
    id: "heineken-long",
    nome: "Heineken Long Neck",
    secao: "cervejas",
    rotulo: "Cerveja puro malte",
    volume: "330 ml",
    preco: 8.50,
    descricao: "Lager holandesa, amargor limpo. Sai da geladeira no ponto.",
    imagem: "assets/img/produtos/heineken-long.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "heineken-lata",
    nome: "Heineken Lata",
    secao: "cervejas",
    rotulo: "Cerveja puro malte",
    volume: "350 ml",
    preco: 6.90,
    descricao: "A mesma Heineken, no formato que rende mais na mesa.",
    imagem: "assets/img/produtos/heineken-lata.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "stella-artois",
    nome: "Stella Artois",
    secao: "cervejas",
    rotulo: "Cerveja premium",
    volume: "275 ml",
    preco: 7.50,
    descricao: "Belga, delicada e com final seco. Peça no cálice.",
    imagem: "assets/img/produtos/stella-artois.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "corona",   // CONFERIR
    nome: "Corona Extra",
    secao: "cervejas",
    rotulo: "Cerveja premium",
    volume: "330 ml",
    preco: 9.90,
    descricao: "Leve e refrescante. Uma rodela de limão no gargalo e pronto.",
    imagem: "assets/img/produtos/corona.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "amstel",
    nome: "Amstel Lager",
    secao: "cervejas",
    rotulo: "Cerveja puro malte",
    volume: "330 ml",
    preco: 7.90,
    descricao: "Puro malte suave, sem amargor agressivo. Agrada todo mundo.",
    imagem: "assets/img/produtos/amstel.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "eisenbahn",   // CONFERIR
    nome: "Eisenbahn Pilsen",
    secao: "cervejas",
    rotulo: "Cerveja puro malte",
    volume: "355 ml",
    preco: 8.90,
    descricao: "Pilsen catarinense, corpo médio e bem lupulada.",
    imagem: "assets/img/produtos/eisenbahn.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "brahma",
    nome: "Brahma Chopp",
    secao: "cervejas",
    rotulo: "Cerveja pilsen",
    volume: "350 ml",
    preco: 4.50,
    descricao: "A cerveja de todo dia. Gelada, barata e sem mistério.",
    imagem: "assets/img/produtos/brahma.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "skol",   // CONFERIR
    nome: "Skol Pilsen",
    secao: "cervejas",
    rotulo: "Cerveja pilsen",
    volume: "350 ml",
    preco: 4.50,
    descricao: "Leve e redonda. A que desce redondo mesmo.",
    imagem: "assets/img/produtos/skol.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "antarctica",   // CONFERIR
    nome: "Antarctica Original",
    secao: "cervejas",
    rotulo: "Cerveja pilsen",
    volume: "350 ml",
    preco: 4.50,
    descricao: "Pilsen tradicional brasileira, amargor na medida.",
    imagem: "assets/img/produtos/antarctica.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "budweiser",   // CONFERIR
    nome: "Budweiser",
    secao: "cervejas",
    rotulo: "Cerveja premium",
    volume: "350 ml",
    preco: 5.90,
    descricao: "American lager, suave e fácil. Boa para churrasco longo.",
    imagem: "assets/img/produtos/budweiser.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "original",
    nome: "Antarctica Original",
    secao: "cervejas",
    rotulo: "Cerveja puro malte",
    volume: "350 ml",
    preco: 5.50,
    descricao: "Puro malte clássico. Para quem gosta de cerveja com corpo.",
    imagem: "assets/img/produtos/original.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "imperio",
    nome: "Cerveja Império",
    secao: "cervejas",
    rotulo: "Cerveja pilsen",
    volume: "350 ml",
    preco: 4.90,
    descricao: "Pilsen leve e econômica. Ótima para encher a caixa térmica.",
    imagem: "assets/img/produtos/imperio.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "cerveja-600",   // CONFERIR
    nome: "Cerveja 600 ml",
    secao: "cervejas",
    rotulo: "Cerveja pilsen",
    volume: "600 ml",
    preco: 12.90,
    descricao: "A garrafa de mesa. Divide bem entre dois ou três.",
    imagem: "assets/img/produtos/cerveja-600.svg",
    pagamento: "",
    estoque: true
  },

  /* ===== ICE ================================================================= */
  {
    id: "ice-51-limao",
    nome: "51 Ice Limão",
    secao: "ice",
    rotulo: "Bebida mista",
    volume: "275 ml",
    preco: 8.90,
    descricao: "Cachaça com limão, doce e leve. Beba muito gelada.",
    imagem: "assets/img/produtos/ice-51-limao.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "ice-51-laranja",
    nome: "51 Ice Laranja",
    secao: "ice",
    rotulo: "Bebida mista",
    volume: "275 ml",
    preco: 8.90,
    descricao: "Versão cítrica e mais doce. Sucesso em festa.",
    imagem: "assets/img/produtos/ice-51-laranja.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "ice-51-uva",
    nome: "51 Ice Uva",
    secao: "ice",
    rotulo: "Bebida mista",
    volume: "275 ml",
    preco: 8.90,
    descricao: "Sabor uva, o mais adocicado da linha.",
    imagem: "assets/img/produtos/ice-51-uva.svg",
    pagamento: "",
    estoque: true
  },

  /* ===== ENERGÉTICOS ========================================================= */
  {
    id: "red-bull",
    nome: "Red Bull Energy Drink",
    secao: "energeticos",
    rotulo: "Energético",
    volume: "250 ml",
    preco: 12.90,
    descricao: "O original. Taurina e cafeína no formato clássico.",
    imagem: "assets/img/produtos/red-bull.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "monster-verde",
    nome: "Monster Energy",
    secao: "energeticos",
    rotulo: "Energético",
    volume: "473 ml",
    preco: 11.90,
    descricao: "A lata verde tradicional. Lata grande, preço justo.",
    imagem: "assets/img/produtos/monster-verde.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "monster-juice",
    nome: "Monster Juice",
    secao: "energeticos",
    rotulo: "Energético",
    volume: "473 ml",
    preco: 11.90,
    descricao: "Versão com suco, bem menos agressiva no paladar.",
    imagem: "assets/img/produtos/monster-juice.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "monster-ultra",
    nome: "Monster Ultra",
    secao: "energeticos",
    rotulo: "Energético",
    volume: "473 ml",
    preco: 11.90,
    descricao: "Zero açúcar, sabor cítrico leve.",
    imagem: "assets/img/produtos/monster-ultra.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "tnt-lata",
    nome: "TNT Energy Drink",
    secao: "energeticos",
    rotulo: "Energético",
    volume: "269 ml",
    preco: 8.90,
    descricao: "Nacional e forte. Combina bem com vodka.",
    imagem: "assets/img/produtos/tnt-lata.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "tnt-garrafa",
    nome: "TNT Energy Garrafa",
    secao: "energeticos",
    rotulo: "Energético",
    volume: "2 litros",
    preco: 14.90,
    descricao: "Formato família, para render a noite inteira.",
    imagem: "assets/img/produtos/tnt-garrafa.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "baly-lata",
    nome: "Baly Energy Drink",
    secao: "energeticos",
    rotulo: "Energético",
    volume: "473 ml",
    preco: 7.90,
    descricao: "Lata grande pelo preço de uma pequena. O mais vendido daqui.",
    imagem: "assets/img/produtos/baly-lata.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "baly-garrafa",
    nome: "Baly Garrafa",
    secao: "energeticos",
    rotulo: "Energético",
    volume: "2 litros",
    preco: 16.90,
    descricao: "Garrafão para a mesa cheia. Sabores variados na loja.",
    imagem: "assets/img/produtos/baly-garrafa.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "flying-horse",
    nome: "Flying Horse",
    secao: "energeticos",
    rotulo: "Energético",
    volume: "2 litros",
    preco: 17.90,
    descricao: "Taurina e cafeína no garrafão. Rende muito drink.",
    imagem: "assets/img/produtos/flying-horse.svg",
    pagamento: "",
    estoque: true
  },

  /* ===== REFRIGERANTES ======================================================= */
  {
    id: "coca-cola-2l",
    nome: "Coca-Cola",
    secao: "refrigerantes",
    rotulo: "Refrigerante",
    volume: "2 litros",
    preco: 12.90,
    descricao: "Gelada na hora. A companhia obrigatória do whisky.",
    imagem: "assets/img/produtos/coca-cola-2l.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "coca-cola-lata",
    nome: "Coca-Cola Lata",
    secao: "refrigerantes",
    rotulo: "Refrigerante",
    volume: "350 ml",
    preco: 5.50,
    descricao: "Dose individual, sempre no freezer.",
    imagem: "assets/img/produtos/coca-cola-lata.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "pepsi-2l",
    nome: "Pepsi",
    secao: "refrigerantes",
    rotulo: "Refrigerante",
    volume: "2 litros",
    preco: 9.90,
    descricao: "Mais doce que a concorrente. Segura bem em drink.",
    imagem: "assets/img/produtos/pepsi-2l.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "pepsi-lata",
    nome: "Pepsi Lata",
    secao: "refrigerantes",
    rotulo: "Refrigerante",
    volume: "350 ml",
    preco: 4.90,
    descricao: "Lata gelada, pronta para beber.",
    imagem: "assets/img/produtos/pepsi-lata.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "fanta-laranja-2l",
    nome: "Fanta Laranja",
    secao: "refrigerantes",
    rotulo: "Refrigerante",
    volume: "2 litros",
    preco: 9.90,
    descricao: "Cítrica e doce. A preferida da criançada.",
    imagem: "assets/img/produtos/fanta-laranja-2l.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "fanta-laranja-lata",
    nome: "Fanta Laranja Lata",
    secao: "refrigerantes",
    rotulo: "Refrigerante",
    volume: "350 ml",
    preco: 4.90,
    descricao: "Formato individual, direto da geladeira.",
    imagem: "assets/img/produtos/fanta-laranja-lata.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "fanta-uva-2l",
    nome: "Fanta Uva",
    secao: "refrigerantes",
    rotulo: "Refrigerante",
    volume: "2 litros",
    preco: 9.90,
    descricao: "Sabor uva, o mais doce da prateleira.",
    imagem: "assets/img/produtos/fanta-uva-2l.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "sprite-2l",
    nome: "Sprite",
    secao: "refrigerantes",
    rotulo: "Refrigerante",
    volume: "2 litros",
    preco: 10.90,
    descricao: "Limão e leveza. Base certa para vodka e gin.",
    imagem: "assets/img/produtos/sprite-2l.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "guarana-2l",
    nome: "Guaraná Antarctica",
    secao: "refrigerantes",
    rotulo: "Refrigerante",
    volume: "2 litros",
    preco: 10.50,
    descricao: "O brasileiro da geladeira. Vai bem com tudo.",
    imagem: "assets/img/produtos/guarana-2l.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "soda-limonada-2l",   // CONFERIR
    nome: "Soda Limonada",
    secao: "refrigerantes",
    rotulo: "Refrigerante",
    volume: "2 litros",
    preco: 9.50,
    descricao: "Cítrica e seca. Boa para cortar doçura em drink.",
    imagem: "assets/img/produtos/soda-limonada-2l.svg",
    pagamento: "",
    estoque: true
  },

  /* ===== SUCOS =============================================================== */
  {
    id: "del-valle-laranja",
    nome: "Del Valle Laranja",
    secao: "sucos",
    rotulo: "Néctar de fruta",
    volume: "1 litro",
    preco: 11.90,
    descricao: "Caixinha de laranja. Boa pura ou como base de drink.",
    imagem: "assets/img/produtos/del-valle-laranja.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "del-valle-uva",
    nome: "Del Valle Uva",
    secao: "sucos",
    rotulo: "Néctar de fruta",
    volume: "1 litro",
    preco: 11.90,
    descricao: "Sabor uva, encorpado e doce.",
    imagem: "assets/img/produtos/del-valle-uva.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "del-valle-maracuja",
    nome: "Del Valle Maracujá",
    secao: "sucos",
    rotulo: "Néctar de fruta",
    volume: "1 litro",
    preco: 11.90,
    descricao: "Maracujá ácido na medida. Excelente com vodka.",
    imagem: "assets/img/produtos/del-valle-maracuja.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "del-valle-morango",
    nome: "Del Valle Morango",
    secao: "sucos",
    rotulo: "Néctar de fruta",
    volume: "1 litro",
    preco: 11.90,
    descricao: "Vermelho e doce. Sai muito em batida.",
    imagem: "assets/img/produtos/del-valle-morango.svg",
    pagamento: "",
    estoque: true
  },

  /* ===== ÁGUAS E ISOTÔNICOS ================================================== */
  {
    id: "agua-mineral",
    nome: "Água Mineral",
    secao: "aguas",
    rotulo: "Água sem gás",
    volume: "500 ml",
    preco: 3.00,
    descricao: "Gelada, sempre à mão. Alterne entre uma dose e outra.",
    imagem: "assets/img/produtos/agua-mineral.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "agua-com-gas",
    nome: "Água com Gás",
    secao: "aguas",
    rotulo: "Água com gás",
    volume: "500 ml",
    preco: 4.50,
    descricao: "Para alongar o drink ou dar um respiro entre as doses.",
    imagem: "assets/img/produtos/agua-com-gas.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "gatorade",   // CONFERIR
    nome: "Isotônico",
    secao: "aguas",
    rotulo: "Isotônico",
    volume: "500 ml",
    preco: 9.90,
    descricao: "Repõe sal e líquido. O seguro do dia seguinte.",
    imagem: "assets/img/produtos/gatorade.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "cha-leao",   // CONFERIR
    nome: "Chá Gelado",
    secao: "aguas",
    rotulo: "Chá pronto",
    volume: "340 ml",
    preco: 6.90,
    descricao: "Chá gelado em lata, doce leve. Sabores variados na loja.",
    imagem: "assets/img/produtos/cha-leao.svg",
    pagamento: "",
    estoque: true
  },

  /* ===== GELO E DESCARTÁVEIS ================================================= */
  {
    id: "coco-quadrado",
    nome: "Coco Quadrado",
    secao: "diversos",
    rotulo: "Água de coco",
    volume: "Bloco congelado",
    preco: 12.90,
    descricao: "Água de coco congelada em bloco. Serve de gelo e de bebida.",
    imagem: "assets/img/produtos/coco-quadrado.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "gelo",   // CONFERIR
    nome: "Gelo em Cubos",
    secao: "diversos",
    rotulo: "Gelo",
    volume: "Saco de 5 kg",
    preco: 15.00,
    descricao: "Cubo firme, derrete devagar. Não aguada o drink.",
    imagem: "assets/img/produtos/gelo.svg",
    pagamento: "",
    estoque: true
  },
  {
    id: "copos-descartaveis",
    nome: "Copos Descartáveis",
    secao: "diversos",
    rotulo: "Descartáveis",
    volume: "Pacote 100 un.",
    preco: 12.90,
    descricao: "Copo de festa, 300 ml. Resistente o bastante para a noite toda.",
    imagem: "assets/img/produtos/copos-descartaveis.svg",
    pagamento: "",
    estoque: true
  }
];

/* ==========================================================================
   CONFIGURAÇÕES DA LOJA
   ========================================================================== */
const LOJA = {
  nome: "Adega do Franco",
  whatsapp: "5519993285234",        // só números, com 55 e DDD
  telefoneExibicao: "(19) 99328-5234",
  endereco: {
    linha1: "Av. Minasa, 1240",
    bairro: "Vila San Martin",
    cidade: "Sumaré – SP",
    cep: "CEP 13180-165"
  },
  instagram: "https://instagram.com/",   // TROCAR pelo perfil real
  facebook: "https://facebook.com/",     // TROCAR pelo perfil real

  // Link de pagamento para o pedido fechado do carrinho (opcional).
  // Vazio = o carrinho fecha pelo WhatsApp com o pedido já montado.
  pagamentoCarrinho: "",

  // 0 = domingo, 1 = segunda ... 6 = sábado
  // abre/fecha em minutos desde a meia-noite. fechado: true = não abre.
  horarios: [
    { dia: "Domingo",       abre: 0,           fecha: 20 * 60 },
    { dia: "Segunda-feira", fechado: true },
    { dia: "Terça-feira",   abre: 9 * 60 + 30, fecha: 24 * 60 },
    { dia: "Quarta-feira",  abre: 9 * 60 + 30, fecha: 24 * 60 },
    { dia: "Quinta-feira",  abre: 9 * 60 + 30, fecha: 24 * 60 },
    { dia: "Sexta-feira",   abre: 9 * 60 + 30, fecha: 24 * 60 },
    { dia: "Sábado",        abre: 9 * 60,      fecha: 24 * 60 }
  ]
};
