let cartItems = [];
function showAlert() {
    alert("Item added to cart");
}
function addToCart(name, price) {
    cartItems.push({ name, price });
    displayCart();
}
function displayCart() {
    const cartContainer = document.getElementById("cart-items");
    cartContainer.innerHTML = "";
    cartItems.forEach((item, index) => {
        const div = document.createElement("div");
        div.innerHTML = `${item.name} - ${item.price} EGP`;
        cartContainer.appendChild(div);
    });
}
document.getElementById("totalBtn").addEventListener("click", function() {
    let total = 0;
    cartItems.forEach(item => {
        total += item.price;
    });
    document.getElementById("totalPrice").textContent = "Total Price: " + total + " EGP";
});
function alert2() {
    alert("Thanks! We've received your message");
}