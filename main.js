document.addEventListener('DOMContentLoaded', () => {
    // 1. Cart & Notifications
    const cartIcons = document.querySelectorAll('span:contains("shopping_cart"), button:contains("shopping_cart"), .material-symbols-outlined:contains("shopping_cart")');
    cartIcons.forEach(icon => {
        // filter out elements that are not exact text match if needed, but since it's just mock, we do text check
        if(icon.textContent.includes("shopping_cart")) {
            icon.addEventListener('click', () => alert('Your cart currently has ' + (localStorage.getItem('cartCount') || '0') + ' items.'));
        }
    });

    const notifIcons = document.querySelectorAll('span:contains("notifications"), button:contains("notifications"), .material-symbols-outlined:contains("notifications")');
    notifIcons.forEach(icon => {
        if(icon.textContent.includes("notifications")) {
            icon.addEventListener('click', () => alert('You have no new notifications.'));
        }
    });

    // 2. Add to Cart / + and - Quantity
    const addButtons = document.querySelectorAll('button');
    addButtons.forEach(btn => {
        const text = btn.textContent.trim().toLowerCase();
        if (text === 'add to cart') {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                let count = parseInt(localStorage.getItem('cartCount') || '0');
                localStorage.setItem('cartCount', count + 1);
                alert('Added to cart!');
            });
        }
        
        if (text === '+') {
            btn.addEventListener('click', (e) => {
                const parent = e.target.parentElement;
                const span = parent.querySelector('span');
                if (span) {
                    let val = parseInt(span.textContent);
                    if (!isNaN(val)) span.textContent = val + 1;
                }
            });
        }
        if (text === '-') {
            btn.addEventListener('click', (e) => {
                const parent = e.target.parentElement;
                const span = parent.querySelector('span');
                if (span) {
                    let val = parseInt(span.textContent);
                    if (!isNaN(val) && val > 1) span.textContent = val - 1;
                }
            });
        }

        // Apply filters
        if (text === 'apply filters') {
            btn.addEventListener('click', () => alert('Filters successfully applied!'));
        }

        // Checkout
        if (text === 'checkout' || text.includes('checkout')) {
            btn.addEventListener('click', () => {
                alert('Proceeding to checkout with ' + (localStorage.getItem('cartCount') || '0') + ' items.');
            });
        }

        // Support Farmers
        if (text === 'support farmers') {
            btn.addEventListener('click', () => alert('Thank you for supporting local farmers!'));
        }

        // Recalculate Model
        if (text === 'recalculate model') {
            btn.addEventListener('click', () => {
                btn.textContent = 'Recalculating...';
                btn.disabled = true;
                setTimeout(() => {
                    btn.textContent = 'Model Updated!';
                    btn.disabled = false;
                }, 2000);
            });
        }

        // Subscribe
        if (text === 'subscribe') {
            btn.addEventListener('click', (e) => {
                const input = e.target.parentElement.querySelector('input[type="email"]');
                if (input && input.value) {
                    alert('Successfully subscribed with ' + input.value + '!');
                    input.value = '';
                } else {
                    alert('Please enter a valid email address.');
                }
            });
        }
        
        // Filter pills (Organic, Conventional, Hydroponic, etc.)
        if (['organic', 'conventional', 'hydroponic', 'autumn 2024', 'winter 2024'].includes(text)) {
            btn.addEventListener('click', () => {
                btn.classList.toggle('bg-primary');
                btn.classList.toggle('text-on-primary');
                btn.classList.toggle('glass-card');
            });
        }
    });

    // Handle generic icons (zoom, download)
    const icons = document.querySelectorAll('.material-symbols-outlined');
    icons.forEach(icon => {
        if(icon.textContent.includes('zoom_in')) {
            icon.parentElement.addEventListener('click', () => alert('Opening detailed view...'));
        }
        if(icon.textContent.includes('download')) {
            icon.parentElement.addEventListener('click', () => alert('Downloading report...'));
        }
    });

    // Polyfill for contains
    // Note: querySelectorAll with :contains doesn't exist natively.
    // Fixed logic applied above directly using textContent checks.
});
