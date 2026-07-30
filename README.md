# Bar do Monte Jorge

Site institucional do Bar do Monte Jorge — comida de boteco misturada com American BBQ, cerveja gelada e outras gostosuras, em Curitiba.

## Funcionalidades

- Cardápio digital carregado dinamicamente a partir de `produtos.json`, organizado por categorias (Sanduíches de Forno, Clássicos, Petiscos e Outros)
- Carrinho de pedidos com contador e total, com fechamento do pedido direto pelo WhatsApp
- Seção de horários, endereço e redes sociais
- Layout responsivo com menu mobile

## Estrutura do projeto

```
├── index.html        # Estrutura da página
├── style.css          # Estilos
├── main.js            # Lógica do carrinho, navegação e renderização do cardápio
├── produtos.js        # Carregamento/consumo dos dados de produtos
├── produtos.json       # Dados do cardápio (nome, descrição, preço, categoria, imagem)
└── images/             # Imagens do site e dos produtos
```

## Como rodar localmente

Como o site consome `produtos.json` via fetch, é necessário servir os arquivos por um servidor HTTP local (abrir o `index.html` direto pelo navegador pode bloquear a requisição por CORS).

Com Python:

```bash
python -m http.server 8000
```

Com Node (usando o pacote `serve`):

```bash
npx serve .
```

Depois acesse `http://localhost:8000` (ou a porta indicada) no navegador.

## Endereço

Rua Professor Dário Veloso, 581 — Vila Izabel, Curitiba - PR, 80320-050
