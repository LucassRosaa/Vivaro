<template>
  <main class="checkout-page">
    <div class="checkout-container">
      <h1 class="page-title">Finalizar Compra</h1>

      <div v-if="orderPlaced" class="order-success">
        <h2>Obrigado pelo seu pedido!</h2>
        <p>Sua compra foi finalizada com sucesso. Um resumo do pedido foi enviado para o seu e-mail.</p>
        <router-link to="/" class="continue-shopping-btn">Continuar Comprando</router-link>
      </div>

      <div v-else class="checkout-layout">
        <div class="checkout-form">
          <form @submit.prevent="placeOrder">
            <section>
              <h3>1. Detalhes de Contato</h3>
              <div class="form-group">
                <label for="name">Nome Completo</label>
                <input type="text" id="name" v-model="form.name" required>
              </div>
              <div class="form-group">
                <label for="email">E-mail</label>
                <input type="email" id="email" v-model="form.email" required>
              </div>
            </section>

            <section>
              <h3>2. Endereço de Entrega</h3>
              <div class="form-group">
                <label for="address">Endereço</label>
                <input type="text" id="address" v-model="form.address" required>
              </div>
            </section>

            <section>
              <h3>3. Pagamento (Fictício)</h3>
              <div class="form-group">
                <label for="card-number">Número do Cartão</label>
                <input type="text" id="card-number" placeholder="0000 0000 0000 0000" required>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="card-expiry">Validade</label>
                  <input type="text" id="card-expiry" placeholder="MM/AA" required>
                </div>
                <div class="form-group">
                  <label for="card-cvc">CVC</label>
                  <input type="text" id="card-cvc" placeholder="123" required>
                </div>
              </div>
            </section>

            <button type="submit" class="submit-order-btn">Confirmar Pedido</button>
          </form>
        </div>

        <div class="order-summary">
          <h3>Resumo do Pedido</h3>
          <div v-if="cart.items.length > 0">
            <div v-for="item in cart.items" :key="item.id" class="summary-item">
              <span>{{ item.name }} (x{{ item.quantity }})</span>
              <span>R$ {{ (item.price * item.quantity).toFixed(2).replace('.', ',') }}</span>
            </div>
            <div class="summary-total">
              <span>Total</span>
              <span>R$ {{ cart.totalPrice.toFixed(2).replace('.', ',') }}</span>
            </div>
          </div>
          <p v-else>Seu carrinho está vazio.</p>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import cart from '@/store/cart';

const orderPlaced = ref(false);
const form = ref({
  name: '',
  email: '',
  address: '',
});

const placeOrder = () => {
  // Simulate order placement
  console.log('Order placed:', form.value, cart.items);
  orderPlaced.value = true;
  // Clear the cart
  cart.items = [];
};
</script>

<style scoped>
.checkout-page {
  padding: 40px 15px;
  background-color: #f9f9f9;
  font-family: 'Inter', sans-serif;
}

.checkout-container {
  max-width: 1100px;
  margin: 0 auto;
}

.page-title {
  text-align: center;
  font-family: 'Garamond', serif;
  font-weight: 100;
  font-size: 2.5rem;
  margin-bottom: 40px;
}

.checkout-layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
}

.checkout-form {
  background-color: #fff;
  padding: 30px;
  border-radius: 8px;
}

.checkout-form section {
  margin-bottom: 30px;
}

h3 {
  font-family: 'Garamond', serif;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.form-row {
  display: flex;
  gap: 15px;
}

.form-row .form-group {
  flex: 1;
}

.order-summary {
  background-color: #fff;
  padding: 30px;
  border-radius: 8px;
  height: fit-content;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  font-size: 0.9rem;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  font-weight: bold;
  font-size: 1.2rem;
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.submit-order-btn {
  width: 100%;
  padding: 18px 20px;
  background-color: #F09C75;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  font-weight: bold;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-top: 10px;
}

.submit-order-btn:hover {
  background-color: #d98c6a;
}

.order-success {
  text-align: center;
  background-color: #fff;
  padding: 60px;
  border-radius: 8px;
}

.order-success h2 {
  font-family: 'Garamond', serif;
  font-size: 2rem;
  margin-bottom: 20px;
}

.continue-shopping-btn {
  display: inline-block;
  margin-top: 20px;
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
</style>