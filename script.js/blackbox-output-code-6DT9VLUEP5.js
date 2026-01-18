// Sample product data (in a real app, this could come from an API)
const products = {
    men: [
        { id: 1, name: 'Men\'s Urban Jacket', price: 80, image: 'https://picsum.photos/250/200?random=4' },
        { id: 2, name: 'Men\'s Slim Fit Pants', price: 60, image: 'https://picsum.photos/250/200?random=5' },
        { id: 3, name: 'Men\'s Graphic Tee', price: 35, image: 'https://picsum.photos/250/200?random=6' }
    ],
    women: [
        { id: 4, name: 'Women\'s Denim Jacket', price: 75, image: 'https://picsum.photos/250/200?random=7' },
        { id: 5, name: 'Women\'s High-Waist Jeans', price: 55, image: 'https://picsum.photos/250/200?random=8' },
        { id: 6, name: 'Women\'s Crop Top', price: 30, image: 'https://picsum.photos/250/200?random=9' }
    ],
    streetwear: [
        { id: 7, name: 'Streetwear Hoodie', price: 65, image: 'https://picsum.photos/250/200?random=10' },
        { id: 8, name: 'Streetwear Sneakers', price: 90, image: 'https://picsum.photos/250/200?random=11' },
        { id: 9, name: 'Streetwear Cap', price: 25, image: 'https://picsum.photos/250/200?random=12' }
    ]
};

// Load products into the shop section
function loadProducts() {
    Object.keys(products).forEach(category => {
        const container = document.getElementById(`${category}-products`);
        products[category].forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h4>${product.name}</h4>
                <p>$${product.price}</p>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            `;
            container.appendChild(card);
        });
    });
}

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

function addToCart(productId) {
    const product = Object.values(products).flat().find(p => p.id == productId);
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function displayCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        total += item.price;
        cartItems.innerHTML += `<p>${item.name} - $${item.price}</p>`;
    });
    document.getElementById('cart-total').textContent = total;
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    updateCartCount();

    // Add to cart buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            addToCart(e.target.dataset.id);
        }
    });

    // Cart modal
    const modal = document.getElementById('cart-modal');
    const cartBtn = document.getElementById('cart-btn');
    const closeBtn = document.querySelector('.close');

    cartBtn.addEventListener('click', () => {
        displayCart();
        modal.style.display = 'block';
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Contact form (front-end demo)
    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your message has been sent. (Demo)');
    });
});