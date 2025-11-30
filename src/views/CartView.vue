<template>
  <main class="cart-page">
    <div class="cart-container">
      <h1>Carrinho de Compras</h1>
      <div v-if="cart.items.length === 0" class="empty-cart">
        <p>Seu carrinho está vazio.</p>
        <router-link to="/" class="continue-shopping-btn">Continuar Comprando</router-link>
      </div>
      <div v-else>
        <div class="cart-items">
          <div v-for="item in cart.items" :key="item.id" class="cart-item">
            <img :src="getImageUrl(item.image, item.category)" :alt="item.name" class="item-image">
            <div class="item-details">
              <h3 class="item-name">{{ item.name }}</h3>
              <p class="item-price">R$ {{ item.price.toFixed(2).replace('.', ',') }}</p>
              <div class="item-quantity">
                <label :for="'quantity-' + item.id">Qtd:</label>
                <input
                  :id="'quantity-' + item.id"
                  type="number"
                  :value="item.quantity"
                  @input="updateQuantity(item.id, $event.target.value)"
                  min="1"
                  class="quantity-input"
                >
              </div>
            </div>
            <button @click="cart.removeItem(item.id)" class="remove-item-btn">&times;</button>
          </div>
        </div>
        <div class="cart-summary">
          <h2>Resumo do Pedido</h2>
          <div class="summary-line">
            <span>Subtotal</span>
            <span>R$ {{ cart.totalPrice.toFixed(2).replace('.', ',') }}</span>
          </div>
          <div class="summary-line total">
            <span>Total</span>
            <span>R$ {{ cart.totalPrice.toFixed(2).replace('.', ',') }}</span>
          </div>
          <router-link to="/checkout" class="checkout-btn">Finalizar Compra</router-link>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import cart from '@/store/cart';

const getImageUrl = (imageName, category) => {
  return new URL(`../assets/images/${category}/${imageName}`, import.meta.url).href;
};

const updateQuantity = (productId, quantity) => {
  const newQuantity = parseInt(quantity, 10);
  if (!isNaN(newQuantity)) {
    cart.updateQuantity(productId, newQuantity);
  }
};
</script>

<style scoped>
.cart-page {
  padding: 40px 15px;
  background-color: #f9f9f9;
  font-family: 'Inter', sans-serif;
}

.cart-container {
  max-width: 900px;
  margin: 0 auto;
  background-color: #fff;
  padding: 40px;
  border-radius: 8px;
}

h1 {
  text-align: center;
  margin-bottom: 40px;
  font-family: 'Garamond', serif;
  font-weight: 100;
  font-size: 2.5rem;
}

.empty-cart {
  text-align: center;
  padding: 50px 0;
}

.empty-cart p {
  margin-bottom: 20px;
  font-size: 1.2rem;
}

.continue-shopping-btn {
  background-color: #333;
  color: #fff;
  padding: 12px 25px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

.continue-shopping-btn:hover {
  background-color: #555;
}

.cart-item {
  display: flex;
  align-items: center;
  margin-bottom: 25px;
  padding-bottom: 25px;
  border-bottom: 1px solid #eee;
}

.item-image {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border: 1px solid #eee;
  border-radius: 4px;
  margin-right: 20px;
}

.item-details {
  flex-grow: 1;
}

.item-name {
  font-size: 1.1rem;
  font-weight: bold;
  margin: 0 0 10px;
}

.item-price {
  color: #555;
  margin: 0 0 10px;
}

.quantity-input {
  width: 60px;
  padding: 5px;
  text-align: center;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.remove-item-btn {
  background: none;
  border: none;
  font-size: 1.8rem;
  color: #999;
  cursor: pointer;
  padding: 0 10px;
}

.cart-summary {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px dashed #ccc;
}

.cart-summary h2 {
  font-family: 'Garamond', serif;
  font-weight: 100;
  margin-bottom: 20px;
}

.summary-line {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  font-size: 1.1rem;
}

.summary-line.total {
  font-weight: bold;
  font-size: 1.3rem;
  margin-top: 15px;
}

.checkout-btn {
  width: 100%;
  padding: 18px 20px;
  background-color: #F09C75;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 1.2rem;
  font-weight: bold;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-top: 30px; /* Increased margin-top */
  text-decoration: none; /* Remove underline */
}

.checkout-btn:hover {
  background-color: #d98c6a;
  text-decoration: none; /* Ensure no underline on hover */
}
</style>
