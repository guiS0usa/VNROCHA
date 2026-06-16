// WhatsApp: (98) 98629-7045
const WHATSAPP_NUMBER = '5598986297045';
const ITEM_PRICE = 40;

const nameInput = document.getElementById('nameInput');
const charCounter = document.getElementById('charCounter');
const previewName = document.getElementById('previewName');
const previewNumber = document.getElementById('previewNumber');
const heroName1 = document.getElementById('heroName1');
const heroNumber1 = document.getElementById('heroNumber1');
const numberOptions = document.getElementById('numberOptions');
const sizeOptions = document.getElementById('sizeOptions');
const fontOptions = document.getElementById('fontOptions');
const addToCartBtn = document.getElementById('addToCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutFromCart = document.getElementById('checkoutFromCart');
const continueShoppingBtn = document.getElementById('continueShopping');
const headerCart = document.getElementById('headerCart');
const closeCartBtn = document.getElementById('closeCart');
const cartDropdown = document.getElementById('cartDropdown');
const cartOverlay = document.getElementById('cartOverlay');
const cartCount = document.getElementById('cartCount');
const cartList = document.getElementById('cartList');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');
const customNumberBtn = document.getElementById('customNumberBtn');

let selectedNumber = '10';
let selectedSize = 'M';
let selectedFont = 'classic';
let cart = [];

const fontLabels = {
    classic: 'Clássica',
    bold: 'Negrito',
    modern: 'Moderna',
    mono: 'Monoespaçada'
};

function getFontClass() {
    return selectedFont === 'classic' ? 'font-classic'
        : selectedFont === 'bold' ? 'font-bold'
        : selectedFont === 'modern' ? 'font-modern'
        : 'font-mono';
}

function formatPrice(value) {
    return `R$ ${value.toFixed(2).replace('.', ',')}`;
}

function updatePreview() {
    const typedName = nameInput.value.trim().toUpperCase();
    const displayName = typedName ? typedName.slice(0, 15) : 'SEU NOME';
    const fontClass = getFontClass();
    const longName = displayName.length > 10;
    const placeholder = !typedName;

    [previewName, heroName1].forEach(el => {
        if (!el) return;
        el.textContent = displayName;
        el.className = [
            'jersey__name',
            fontClass,
            longName ? 'jersey__name--long' : '',
            placeholder ? 'jersey__name--placeholder' : ''
        ].filter(Boolean).join(' ');
    });

    [previewNumber, heroNumber1].forEach(el => {
        if (!el) return;
        el.textContent = selectedNumber;
        el.className = `jersey__number ${fontClass}`;
    });
}

function handleNameInput() {
    nameInput.value = nameInput.value.toUpperCase();
    charCounter.textContent = `${nameInput.value.length}/15`;
    updatePreview();
}

function validateName() {
    const name = nameInput.value.trim();
    if (!name) {
        nameInput.focus();
        nameInput.style.borderColor = '#ff5252';
        setTimeout(() => { nameInput.style.borderColor = ''; }, 2000);
        return null;
    }
    return name.toUpperCase();
}

function validateSize() {
    if (!selectedSize) {
        alert('Selecione o tamanho da camisa.');
        sizeOptions.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return false;
    }
    return true;
}

function getCurrentItem() {
    const name = validateName();
    if (!name || !validateSize()) return null;

    return {
        id: Date.now(),
        name,
        number: selectedNumber,
        size: selectedSize,
        font: selectedFont,
        price: ITEM_PRICE
    };
}

function renderCart() {
    cartCount.textContent = cart.length;

    if (cart.length === 0) {
        cartEmpty.hidden = false;
        cartFooter.hidden = true;
        cartList.innerHTML = '';
        return;
    }

    cartEmpty.hidden = true;
    cartFooter.hidden = false;

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = formatPrice(total);

    cartList.innerHTML = cart.map((item, index) => `
        <li class="cart-item">
            <div class="cart-item__info">
                <h3>Camisa Seleção Brasileira</h3>
                <p>
                    Nome: <strong>${item.name}</strong><br>
                    Número: <strong>${item.number}</strong><br>
                    Tamanho: <strong>${item.size}</strong> · Fonte: <strong>${fontLabels[item.font]}</strong>
                </p>
                <button class="cart-item__remove" type="button" data-index="${index}">Remover</button>
            </div>
            <span class="cart-item__price">${formatPrice(item.price)}</span>
        </li>
    `).join('');

    cartList.querySelectorAll('.cart-item__remove').forEach(btn => {
        btn.addEventListener('click', () => {
            cart.splice(Number(btn.dataset.index), 1);
            renderCart();
        });
    });
}

function openCart() {
    cartDropdown.hidden = false;
    cartOverlay.hidden = false;
    headerCart.setAttribute('aria-expanded', 'true');
}

function closeCart() {
    cartDropdown.hidden = true;
    cartOverlay.hidden = true;
    headerCart.setAttribute('aria-expanded', 'false');
}

function toggleCart() {
    if (cartDropdown.hidden) openCart();
    else closeCart();
}

function buildWhatsAppMessage() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const lines = [
        'Olá! Gostaria de finalizar meu pedido:',
        '',
        '📦 *Pedido VNROCHA*',
        ''
    ];

    cart.forEach((item, index) => {
        lines.push(
            `*${index + 1}. Camisa Seleção Brasileira*`,
            `📝 Nome: ${item.name}`,
            `🔢 Número: ${item.number}`,
            `📏 Tamanho: ${item.size}`,
            `🔤 Fonte: ${fontLabels[item.font]}`,
            `💰 ${formatPrice(item.price)}`,
            ''
        );
    });

    lines.push(`*Total: ${formatPrice(total)}*`, '', 'Aguardo retorno para finalizar o pedido!');
    return lines.join('\n');
}

function openWhatsApp() {
    const message = encodeURIComponent(buildWhatsAppMessage());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
}

function finalizePurchase() {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio. Adicione uma camisa antes de finalizar.');
        openCart();
        return;
    }

    openWhatsApp();
    closeCart();
}

function addToCart() {
    const item = getCurrentItem();
    if (!item) return;

    cart.push(item);
    renderCart();
    openCart();

    addToCartBtn.textContent = '✓ ADICIONADO!';
    addToCartBtn.style.background = '#00e676';

    setTimeout(() => {
        addToCartBtn.textContent = 'ADICIONAR AO CARRINHO';
        addToCartBtn.style.background = '';
    }, 1500);
}

nameInput.addEventListener('input', handleNameInput);
nameInput.addEventListener('paste', () => setTimeout(handleNameInput, 0));

numberOptions.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn');
    if (!btn || btn.id === 'customNumberBtn') return;

    numberOptions.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedNumber = btn.dataset.number;
    updatePreview();
});

sizeOptions.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn--size');
    if (!btn) return;

    sizeOptions.querySelectorAll('.option-btn--size').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedSize = btn.dataset.size;
});

customNumberBtn.addEventListener('click', () => {
    const custom = prompt('Digite o número desejado (1-99):');
    if (!custom) return;

    const num = parseInt(custom, 10);
    if (isNaN(num) || num < 1 || num > 99) {
        alert('Por favor, digite um número entre 1 e 99.');
        return;
    }

    numberOptions.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
    customNumberBtn.classList.add('active');
    customNumberBtn.textContent = num;
    selectedNumber = String(num);
    updatePreview();
});

fontOptions.addEventListener('click', (e) => {
    const btn = e.target.closest('.font-btn');
    if (!btn) return;

    fontOptions.querySelectorAll('.font-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedFont = btn.dataset.font;
    updatePreview();
});

addToCartBtn.addEventListener('click', addToCart);
headerCart.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
checkoutBtn.addEventListener('click', finalizePurchase);
checkoutFromCart.addEventListener('click', finalizePurchase);
continueShoppingBtn.addEventListener('click', closeCart);

updatePreview();
renderCart();
