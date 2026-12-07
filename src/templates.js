// REUSABLE PRODUCT CARD TEMPLATE

export function productCard({ id, name, price, category }) {
    return `
        <div class="product-card" data-id="${id}">
            <h2>${name}</h2>
            <p>Price: ${price.toLocaleString()} RWF</p>
            <p>Category: ${category}</p>
        </div>
    `;
}