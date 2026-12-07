
// REUSABLE PRODUCT CARD TEMPLATE

export function productCard({ id, name, price, category }) {
    const categoryClass = category.toLowerCase();

    return `
        <article class="product-card" data-id="${id}">
            <span class="category-badge ${categoryClass}">
                ${category}
            </span>

            <h2>${name}</h2>

            <p class="product-price">
                ${price.toLocaleString()} RWF
            </p>

            <p class="product-category">
                Category: ${category}
            </p>
        </article>
    `;
}
