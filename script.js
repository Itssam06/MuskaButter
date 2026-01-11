document.addEventListener('DOMContentLoaded', function () {

    const pricing = {
        300: { current: 288.20, original: 339.00 },
        500: { current: 450.00, original: 530.00 }
    };

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    let quantity = 1;
    let currentSize = 300;

    const decreaseBtn = document.getElementById('decrease');
    const increaseBtn = document.getElementById('increase');
    const quantityDisplay = document.getElementById('quantity');
    const currentPriceEl = document.getElementById('currentPrice');
    const originalPriceEl = document.getElementById('originalPrice');
    const totalPriceEl = document.getElementById('totalPrice');
    const totalPriceSection = document.getElementById('totalPriceSection');
    const addToCartBtn = document.querySelector('.add-to-cart-btn');

    function updatePrice() {
        const priceData = pricing[currentSize];
        const total = (priceData.current * quantity).toFixed(2);

        currentPriceEl.textContent = `Rs. ${priceData.current.toFixed(2)}`;
        originalPriceEl.textContent = `Rs. ${priceData.original.toFixed(2)}`;

        if (quantity > 1) {
            totalPriceSection.style.display = 'block';
            totalPriceEl.textContent = `Rs. ${total}`;
        } else {
            totalPriceSection.style.display = 'none';
        }
    }

    decreaseBtn.onclick = () => {
        if (quantity > 1) {
            quantity--;
            quantityDisplay.textContent = quantity;
            updatePrice();
        }
    };

    increaseBtn.onclick = () => {
        quantity++;
        quantityDisplay.textContent = quantity;
        updatePrice();
    };

    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSize = parseInt(btn.dataset.size);
            updatePrice();
        };
    });

    addToCartBtn.onclick = () => {
        const product = {
            id: `maska-${currentSize}`,
            name: "Chatpata Peanut Butter",
            size: currentSize,
            price: pricing[currentSize].current,
            quantity
        };

        const existing = cart.find(p => p.id === product.id);
        if (existing) existing.quantity += quantity;
        else cart.push(product);

        localStorage.setItem('cart', JSON.stringify(cart));
        addToCartBtn.innerText = "✓ Added!";
        setTimeout(() => addToCartBtn.innerText = "Add to Cart", 1500);
        updateCartCount();
    };

    function updateCartCount() {
        const count = cart.reduce((a, b) => a + b.quantity, 0);
        let badge = document.querySelector('.cart-badge');
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'cart-badge';
            document.querySelector('.header-icons').appendChild(badge);
        }
        badge.textContent = count;
    }

    updateCartCount();
    updatePrice();

    document.querySelectorAll('.accordion-item').forEach(item => {
        item.querySelector('.accordion-header').onclick = () => {
            item.classList.toggle('active');
        };
    });

    // SHOW MORE REVIEWS
    const showMoreBtn = document.getElementById('showMoreBtn');
    const allReviews = document.querySelectorAll('.review-card');
    let expanded = false;

    showMoreBtn.onclick = () => {
        expanded = !expanded;
        allReviews.forEach((r, i) => {
            if (i >= 3) r.style.display = expanded ? "block" : "none";
        });
        showMoreBtn.innerText = expanded ? "Show Less Reviews" : "Show More Reviews";
    };

    allReviews.forEach((r, i) => { if (i >= 3) r.style.display = "none"; });

});
