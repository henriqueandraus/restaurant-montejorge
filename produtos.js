const PRODUTOS = [
  {
    "id": 1,
    "nome": "Vinagretchen",
    "descricao": "Cachorro quente feito com baguete de fermentação natural e finalizado com queijo muçarela gratinado, mostarda, maionese, ketchup, azeite de oliva e cebolinha.",
    "preco": 27.00,
    "categoria": "Sanduíches de Forno",
    "imagem": "images/de-forno/vinagretchen.jpg"
  },
  {
    "id": 2,
    "nome": "Paranauê",
    "descricao": "Sanduba de barreado feito com baguete de fermentação natural e finalizado com queijo muçarela gratinado, azeite de oliva, pimenta biquinho e cebolinha.",
    "preco": 32.00,
    "categoria": "Sanduíches de Forno",
    "imagem": "images/de-forno/paranaue.jpg"
  },
  {
    "id": 3,
    "nome": "Costelenha",
    "descricao": "Sanduba de costela bovina defumada e desfiada feito com baguete de fermentação natural e finalizado com queijo muçarela gratinado, azeite de oliva e cebolinha.",
    "preco": 35.00,
    "categoria": "Sanduíches de Forno",
    "imagem": "images/de-forno/costelenha.jpg"
  },
  {
    "id": 4,
    "nome": "Cheeseburger salada",
    "descricao": "Pão macio \"estilo méqui\", maionese, burger de 90g, fatia de queijo cheddar, alface e tomate.",
    "preco": 18.00,
    "categoria": "Clássicos",
    "imagem": "images/classicos/cheeseburger-salada.jpg"
  },
  {
    "id": 5,
    "nome": "PCQ - Cheeseburger da casa",
    "descricao": "P de pão, C de carne e Q de queijo. O nosso cheeseburger feito com pão macio \"estilo méqui\", maionese, burger de 90g e fatia de queijo cheddar.",
    "preco": 15.00,
    "categoria": "Clássicos",
    "imagem": "images/classicos/pcq.jpg"
  },
  {
    "id": 6,
    "nome": "Combo de mini-cheeseburger",
    "descricao": "Quatro mini-cheeseburgers (70g cada burger), maionese, queijo cheddar e porção de fritas palito (300g).",
    "preco": 70.00,
    "categoria": "Clássicos",
    "imagem": "images/classicos/combo-mini-cheeseburger.jpg"
  },
  {
    "id": 7,
    "nome": "Minipão com bolinho",
    "descricao": "Pãozinho (macio ou crocante), maionese, alface, tomate, minibolinho de carne bovina (75g) e queijo cheddar.",
    "preco": 14.00,
    "categoria": "Clássicos",
    "imagem": "images/classicos/minipao-com-bolinho.jpg"
  },
  {
    "id": 8,
    "nome": "Sanduíche de pernil defumado",
    "descricao": "Pão d'água crocante, maionese, pernil desfiado, muçarela derretida, cebolinha e azeite.",
    "preco": 30.00,
    "categoria": "Clássicos",
    "imagem": "images/classicos/pernil-defumado.jpg"
  },
  {
    "id": 9,
    "nome": "Pururuca",
    "descricao": "Pele suína crocante temperada com sal e raspas de limão.",
    "preco": 15.00,
    "categoria": "Petiscos",
    "imagem": "images/petiscos/pururuca.jpg"
  },
  {
    "id": 10,
    "nome": "Rollmops",
    "descricao": "Filé de sardinha enrolado em cebola na conserva.",
    "preco": 7.00,
    "categoria": "Petiscos",
    "imagem": "images/petiscos/rollmops.jpg"
  },
  {
    "id": 11,
    "nome": "Mandioca petisco",
    "descricao": "Mandioca frita em cubos com sal temperado da casa.",
    "preco": 30.00,
    "categoria": "Petiscos",
    "imagem": "images/petiscos/mandioca-petisco.jpg"
  },
  {
    "id": 12,
    "nome": "Fritas",
    "descricao": "Porção de 300g de batata frita palito com sal temperado da casa.",
    "preco": 20.00,
    "categoria": "Petiscos",
    "imagem": "images/petiscos/fritas.jpg"
  },
  {
    "id": 13,
    "nome": "Buffet de rabada",
    "descricao": "Buffet livre com rabada defumada servida em molho de tomate, polenta cremosa (à base de leite), arroz branco, agrião e farinha de mandioca. Apenas às quintas-feiras a partir das 18h.",
    "preco": 59.90,
    "categoria": "Outros",
    "imagem": "images/outros/buffet-rabada.jpg",
    "disponibilidade": "Apenas às quintas-feiras a partir das 18h"
  },
  {
    "id": 14,
    "nome": "Chapa de mignon, calabresa e mandioca",
    "descricao": "Chapa com tiras de mignon, calabresa fatiada, mandioca petisco, farofa da casa, cebolinha e azeite de oliva.",
    "preco": 74.90,
    "categoria": "Outros",
    "imagem": "images/outros/chapa-mignon.jpg"
  },
  {
    "id": 15,
    "nome": "Carne de Onça",
    "descricao": "Carne de onça individual. Servida pronta com base de pão de castanhas do Brasil, maionese, carne, cebola crua picada, mostarda escura, cebolinha, azeite de oliva.",
    "preco": 35.00,
    "categoria": "Outros",
    "imagem": "images/classicos/carne-de-onca.jpg"
  },
  {
    "id": 16,
    "nome": "Rollmopinho",
    "descricao": "Pão macio \"estilo méqui\" levemente tostado, maionese da casa, alface, nacos de sardinha em conserva, cebola em conserva fatiada bem fininha e molho especial super picante (peça à parte se preferir).",
    "preco": 20.00,
    "categoria": "Outros",
    "imagem": "images/outros/rollmopinho.jpg"
  },
  {
    "id": 17,
    "nome": "Escondidinho de rabada",
    "descricao": "Escondidinho feito com fundo de polenta cremosa (à base de leite) recheado com rabada bovina defumada e desfiada, coberto com mais polenta, queijo gratinado e azeite de oliva. Servido com agrião.",
    "preco": 30.00,
    "categoria": "Outros",
    "imagem": "images/outros/escondidinho-rabada.jpg"
  },
  {
    "id": 18,
    "nome": "Bolinhos",
    "descricao": "Bolinhos da casa vendidos por unidade (não servidos em porção). Você monta a sua seleção na quantidade e sabores que preferir.",
    "categoria": "Petiscos",
    "imagem": "images/bolinhos/bolinhos.jpg",
    "variantes": [
      {"sabor": "Carne", "peso": "75g", "preco": 9.00},
      {"sabor": "Costela bovina defumada", "peso": "60g", "preco": 9.00},
      {"sabor": "Feijoada", "peso": "50g", "preco": 7.00},
      {"sabor": "Abóbora cabotiá com cupim", "peso": "50g", "preco": 8.00},
      {"sabor": "Barreado", "peso": "40g", "preco": 7.00},
      {"sabor": "Mandioca e linguiça Blumenau", "peso": "40g", "preco": 7.00},
      {"sabor": "Rabada defumada", "peso": "40g", "preco": 9.00},
      {"sabor": "Cupim defumado", "peso": "40g", "preco": 7.00},
      {"sabor": "Porco defumado", "peso": "40g", "preco": 8.00}
    ]
  }
];
