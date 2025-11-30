<template>
  <header class="header">
    <div class="top-bar">
      <div class="container">
        <a href="#" class="top-bar-link">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">
            <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"/>
          </svg>
          Atendimento ao cliente
        </a>
        <div class="top-bar-center">
          <span>Black Friday até 50% off</span>
        </div>
        <a href="#" class="top-bar-link">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-universal-access" viewBox="0 0 16 16">
            <path d="M8 4.143A1.5 1.5 0 1 0 8 1.143a1.5 1.5 0 0 0 0 3zM6.5 6.216V15.5h1V9.284l1.16.14L10 10.43l.84-.57-1.78-2.67a.5.5 0 0 0-.81-.08l-1.75 2.1zM4.5 5.5A1.5 1.5 0 1 1 4.5 2.5a1.5 1.5 0 0 1 0 3z"/>
            <path d="M12.5 1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM3.143 8.784a.5.5 0 0 1 .53.115l1.623 2.164a.5.5 0 0 1-.81.61L3.063 9.49a.5.5 0 0 1 .08-.706zm7.258 3.56A1.5 1.5 0 1 0 12.5 15a1.5 1.5 0 0 0-2.099-2.656z"/>
          </svg>
          Acessibilidade
        </a>
      </div>
    </div>

    <div class="main-header">
      <div class="container container-constrained">
        <div class="location">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt" viewBox="0 0 16 16">
            <path d="M12.166 8.54c-.298-.242-.644-.43-1.01-.57V4.5a3.5 3.5 0 0 0-7 0v3.47c-.366.14-.712.328-1.01.57C1.565 10.024 1 11.83 1 13.5c0 .63.14 1.22.396 1.742a2.007 2.007 0 0 0 1.573 1.149A2.007 2.007 0 0 0 5 15.5a2.007 2.007 0 0 0 1.031-1.889c.168-.003.336-.006.503-.006s.335.003.504.006A2.007 2.007 0 0 0 9 15.5a2.007 2.007 0 0 0 1.573-1.149 2.007 2.007 0 0 0 .396-1.742c0-1.67-1.565-3.476-3.79-4.96zM8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm0 13.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
          </svg>
          <button @click="isCepModalVisible = true" class="location-btn">Informar meu CEP</button>
        </div>
        <div class="Vivaro-title">
          <router-link to="/">
            <h1>VIVARO</h1>
          </router-link>
        </div>
        <div class="header-actions">
          <div class="search-bar">
            <input type="text" placeholder="Buscar por nome ou código">
            <button>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
              </svg>
            </button>
          </div>
          <a href="#" class="action-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          </a>
          <router-link to="/cart" class="action-icon cart-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-shopping-bag"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-2z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
            <span v-if="cart.totalItems > 0" class="cart-count">{{ cart.totalItems }}</span>
          </router-link>
        </div>
      </div>
    </div>

    <nav class="main-nav">
      <div class="container container-constrained">
        <ul>
          <li
            v-for="(item, index) in menuItems"
            :key="index"
          >
            <router-link :to="item.link">{{ item.name }}</router-link>
          </li>
        </ul>
      </div>
    </nav>
    <CepModal v-if="isCepModalVisible" @close="isCepModalVisible = false" />
  </header>
</template>

<script setup>
import { ref } from 'vue';
import cart from '@/store/cart';
import CepModal from './CepModal.vue';

const isCepModalVisible = ref(false);

const menuItems = ref([
  { name: 'ANÉIS', link: '/aneis' },
  { name: 'PULSEIRAS', link: '/pulseiras' },
  { name: 'BRINCOS', link: '/brincos' },
  { name: 'COLARES', link: '/colares' },
  { name: 'RELÓGIOS', link: '/relogios' },
]);
</script>

<style scoped>
.header {
  font-family: 'Garamond', serif;
  color: #333;
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin: 0 auto;
  padding: 0 40px;
}

.container-constrained {
  max-width: 1300px;
}

/* Top Bar */
.top-bar {
  background-color: #F09C75;
  padding: 9px 0;
  font-size: 14px;
  display: flex;
  align-items: center;
}

.top-bar .container {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
}

.top-bar-link,
.top-bar-link:hover,
.top-bar-link:visited,
.top-bar-link:active {
  color: #333;
  text-decoration: none;
  display: flex;
  align-items: center;
}

.top-bar-link:last-child {
  justify-self: end;
}

.top-bar-center {
  justify-self: center;
  font-weight: bold;
}

/* Main Header */
.main-header {
  padding: 20px 0;
  border-bottom: 1px solid #eee;
}

.main-header .container {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
}

.location {
    display: flex;
    align-items: center;
    font-size: 14px;
    justify-self: start;
}

.location svg {
    margin-right: 5px;
}

.location a {
    color: #333;
    text-decoration: underline;
}

.location-btn {
    background: none;
    border: none;
    cursor: pointer;
    text-decoration: underline;
    font-size: 14px;
    font-family: inherit;
}

.Vivaro-title {
  text-align: center; /* Center the Vivaro title */
  justify-self: center;
}

.Vivaro-title a,
.Vivaro-title a:hover,
.Vivaro-title a:visited,
.Vivaro-title a:active {
  text-decoration: none;
  color: #333; /* Ensure it's always black */
}

.Vivaro-title h1 {
    font-family: 'Times New Roman', Times, serif;
    font-weight: 100;
    font-size: 50px;
    margin: 0;
}

.header-actions {
  display: flex;
  align-items: center;
  justify-self: end;
}

.search-bar {
  display: flex;
  border: 1px solid #ccc;
  border-radius: 5px;
  overflow: hidden;
}

.search-bar input {
  border: none;
  padding: 8px 12px;
  font-size: 14px;
  width: 250px;
}

.search-bar input:focus {
    outline: none;
}

.search-bar button {
  background: transparent;
  border: none;
  padding: 0 12px;
  cursor: pointer;
}

.action-icon {
  margin-left: 20px;
  color: #333;
  position: relative;
}

.cart-icon .cart-count {
  position: absolute;
  top: -5px;
  right: -10px;
  background-color: #e64a19;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 10px;
  font-weight: bold;
}

/* Main Navigation */
.main-nav {
  padding: 15px 0;
}

.main-nav .container {
    justify-content: center;
}

.main-nav ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 50px;
  text-transform: uppercase;
  font-size: 14px;
}

.main-nav a {
    color: #333;
    text-decoration: none;
    font-weight: bold;
    display: flex;
    align-items: center;
}

</style>