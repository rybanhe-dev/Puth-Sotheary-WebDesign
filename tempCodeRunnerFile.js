SHOPPING_CART.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.id);

    if (product) {
        result += product.price * item.quantity;
    }
});