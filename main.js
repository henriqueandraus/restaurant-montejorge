// ===== Configuração =====
const WHATSAPP_NUMERO = "5541996906255";

let produtos = [];
let carrinho = []; // cada item: { produtoId, nome, preco, variante (opcional), quantidade }

// ===== Utilidades =====
function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function gerarChaveItem(produtoId, variante) {
  return variante ? `${produtoId}__${variante}` : `${produtoId}`;
}

// ===== Carregar produtos =====
function carregarProdutos() {
  try {
    produtos = PRODUTOS;
    renderizarCardapio(produtos);
  } catch (erro) {
    document.getElementById('menu-categories').innerHTML =
      '<p class="menu-loading">Não foi possível carregar o cardápio agora. Tente novamente em instantes.</p>';
    console.error('Erro ao carregar produtos:', erro);
  }
}

// ===== Renderizar cardápio =====
function renderizarCardapio(lista) {
  const container = document.getElementById('menu-categories');
  container.innerHTML = '';

  const categorias = [...new Set(lista.map(p => p.categoria))];

  categorias.forEach(categoria => {
    const itensDaCategoria = lista.filter(p => p.categoria === categoria);

    const secao = document.createElement('div');
    secao.className = 'menu-category';

    const titulo = document.createElement('h3');
    titulo.className = 'menu-category-title';
    titulo.textContent = categoria;
    secao.appendChild(titulo);

    const grid = document.createElement('div');
    grid.className = 'menu-grid';

    itensDaCategoria.forEach(produto => {
      grid.appendChild(criarCardProduto(produto));
    });

    secao.appendChild(grid);
    container.appendChild(secao);
  });
}

function criarCardProduto(produto) {
  const card = document.createElement('div');
  card.className = 'menu-item';

  const temVariantes = Array.isArray(produto.variantes) && produto.variantes.length > 0;

  card.innerHTML = `
    <img class="menu-item-img" src="${produto.imagem}" alt="${produto.nome}" loading="lazy"
         onerror="this.style.display='none'">
    <div class="menu-item-body">
      <span class="menu-item-name">${produto.nome}</span>
      <span class="menu-item-desc">${produto.descricao || ''}</span>
      ${temVariantes ? criarSeletorVariantes(produto) : ''}
      <div class="menu-item-footer">
        <span class="menu-item-price">${temVariantes ? '' : formatarPreco(produto.preco)}</span>
        <button class="menu-item-add" aria-label="Adicionar ${produto.nome}">
          <span class="material-symbols-rounded">add</span>
        </button>
      </div>
    </div>
  `;

  const botaoAdd = card.querySelector('.menu-item-add');
  const precoLabel = card.querySelector('.menu-item-price');
  const select = card.querySelector('.menu-item-variant-select');

  if (temVariantes) {
    const atualizarPrecoExibido = () => {
      const variante = produto.variantes.find(v => v.sabor === select.value);
      precoLabel.textContent = variante ? formatarPreco(variante.preco) : '';
    };
    select.addEventListener('change', atualizarPrecoExibido);
    atualizarPrecoExibido();
  }

  botaoAdd.addEventListener('click', () => {
    if (temVariantes) {
      const variante = produto.variantes.find(v => v.sabor === select.value);
      adicionarAoCarrinho(produto.id, produto.nome, variante.preco, variante.sabor);
    } else {
      adicionarAoCarrinho(produto.id, produto.nome, produto.preco, null);
    }
  });

  return card;
}

function criarSeletorVariantes(produto) {
  const opcoes = produto.variantes
    .map(v => `<option value="${v.sabor}">${v.sabor} (${v.peso}) — ${formatarPreco(v.preco)}</option>`)
    .join('');
  return `<select class="menu-item-variant-select">${opcoes}</select>`;
}

// ===== Carrinho =====
function adicionarAoCarrinho(produtoId, nome, preco, variante) {
  const chave = gerarChaveItem(produtoId, variante);
  const itemExistente = carrinho.find(i => gerarChaveItem(i.produtoId, i.variante) === chave);

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({ produtoId, nome, preco, variante, quantidade: 1 });
  }

  renderizarCarrinho();
}

function alterarQuantidade(chave, delta) {
  const item = carrinho.find(i => gerarChaveItem(i.produtoId, i.variante) === chave);
  if (!item) return;

  item.quantidade += delta;
  if (item.quantidade <= 0) {
    carrinho = carrinho.filter(i => gerarChaveItem(i.produtoId, i.variante) !== chave);
  }
  renderizarCarrinho();
}

function removerItem(chave) {
  carrinho = carrinho.filter(i => gerarChaveItem(i.produtoId, i.variante) !== chave);
  renderizarCarrinho();
}

function calcularTotal() {
  return carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
}

function renderizarCarrinho() {
  const container = document.getElementById('cart-items');
  const contador = document.getElementById('cart-count');
  const totalValor = document.getElementById('cart-total-value');

  const totalItens = carrinho.reduce((soma, i) => soma + i.quantidade, 0);
  contador.textContent = totalItens;
  totalValor.textContent = formatarPreco(calcularTotal());

  if (carrinho.length === 0) {
    container.innerHTML = '<p class="cart-empty">Seu carrinho está vazio.</p>';
    return;
  }

  container.innerHTML = '';
  carrinho.forEach(item => {
    const chave = gerarChaveItem(item.produtoId, item.variante);
    const linha = document.createElement('div');
    linha.className = 'cart-line';
    linha.innerHTML = `
      <div>
        <div class="cart-line-name">${item.nome}</div>
        ${item.variante ? `<div class="cart-line-variant">${item.variante}</div>` : ''}
        <div class="cart-line-qty">
          <button data-acao="menos" aria-label="Diminuir quantidade">−</button>
          <span>${item.quantidade}</span>
          <button data-acao="mais" aria-label="Aumentar quantidade">+</button>
        </div>
      </div>
      <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
        <span>${formatarPreco(item.preco * item.quantidade)}</span>
        <button class="cart-line-remove" aria-label="Remover item">
          <span class="material-symbols-rounded">delete</span>
        </button>
      </div>
    `;

    linha.querySelector('[data-acao="menos"]').addEventListener('click', () => alterarQuantidade(chave, -1));
    linha.querySelector('[data-acao="mais"]').addEventListener('click', () => alterarQuantidade(chave, 1));
    linha.querySelector('.cart-line-remove').addEventListener('click', () => removerItem(chave));

    container.appendChild(linha);
  });
}

// ===== Abrir / fechar carrinho =====
function abrirCarrinho() {
  document.getElementById('cart-drawer').classList.add('is-open');
  document.getElementById('cart-overlay').classList.add('is-visible');
}

function fecharCarrinho() {
  document.getElementById('cart-drawer').classList.remove('is-open');
  document.getElementById('cart-overlay').classList.remove('is-visible');
}

// ===== Montar mensagem do WhatsApp =====
function montarMensagemWhatsapp() {
  if (carrinho.length === 0) return '';

  let mensagem = 'Olá! Gostaria de fazer o seguinte pedido:%0A%0A';

  carrinho.forEach(item => {
    const nomeCompleto = item.variante ? `${item.nome} (${item.variante})` : item.nome;
    mensagem += `• ${item.quantidade}x ${nomeCompleto} — ${formatarPreco(item.preco * item.quantidade)}%0A`;
  });

  mensagem += `%0ATotal: ${formatarPreco(calcularTotal())}`;

  return `https://wa.me/${WHATSAPP_NUMERO}?text=${mensagem}`;
}

// ===== Inicialização =====
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('ano-atual').textContent = new Date().getFullYear();

  carregarProdutos();

  document.getElementById('cart-toggle').addEventListener('click', abrirCarrinho);
  document.getElementById('cart-close').addEventListener('click', fecharCarrinho);
  document.getElementById('cart-overlay').addEventListener('click', fecharCarrinho);

  document.getElementById('nav-toggle').addEventListener('click', () => {
    document.getElementById('main-nav').classList.toggle('is-open');
  });

  document.getElementById('cart-checkout').addEventListener('click', () => {
    if (carrinho.length === 0) return;
    window.open(montarMensagemWhatsapp(), '_blank');
  });

  document.querySelectorAll('.whatsapp-cta').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      window.open(`https://wa.me/${WHATSAPP_NUMERO}`, '_blank');
    });
  });
});
