document.addEventListener('DOMContentLoaded', async () => {
    // Load Products
    const response = await fetch('http://localhost:3000/api/products');
    const products = await response.json();
    const grid = document.getElementById('product-grid');
    
    products.forEach(product => {
        grid.innerHTML += `
            <div class="card">
                <img src="${product.image}" alt="${product.name}">
                <div class="card-info">
                    <h3>${product.name}</h3>
                    <p class="price">$${product.price}</p>
                    <button class="btn" onclick="addToCart('${product._id}')">Add to Cart</button>
                </div>
            </div>
        `;
    });

    // Contact Form
    document.getElementById('contact-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        alert('Message sent! We will contact you soon.');
    });
});

function addToCart(productId) {
    alert('Product added to cart!');
    document.getElementById('cart-count').innerText = 
        parseInt(document.getElementById('cart-count').innerText) + 1;
}