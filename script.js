let cart = [];
function addToCart(item, price) {
  cart.push({item, price});
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById('cart');
  cartList.innerHTML = '';
  let total = 0;
  cart.forEach(it => {
    const li = document.createElement('li');
    li.textContent = it.item + ': ₹' + it.price;
    cartList.appendChild(li);
    total += it.price;
  });
  document.getElementById('total').textContent = 'Total: ₹' + total;
}

document.getElementById('orderForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Order placed! Delivery to: ' + document.getElementById('address').value);
  cart = [];
  updateCart();
  this.reset();
});
