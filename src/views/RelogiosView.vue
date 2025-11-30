<template>
  <main class="product-page">
    <h1 class="page-title">Relógios</h1>
    <div class="product-grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import ProductCard from '@/components/ProductCard.vue';

const products = ref([
  { id: 21, name: 'Relógio Tommy Hilfiger Feminino Aço Dourado 1782655', price: 690.00, originalPrice: 1150.00, image: 'Relogio-Tommy-Hilfiger-Feminino-Aco-Dourado-1782655-85752_1_set.webp', category: 'relogios', tag: { text: '40% OFF', type: 'discount' } },
  { id: 22, name: 'Relógio Tommy Hilfiger Masculino Borracha Azul 1792073', price: 714.00, originalPrice: 1190.00, image: 'Relogio-Tommy-Hilfiger-Masculino-Borracha-Azul-1792073-71107_1_set.webp', category: 'relogios', tag: { text: '40% OFF', type: 'discount' } },
  { id: 23, name: 'Relógio Akium Lady Casual Feminino Couro Cinza', price: 399.00, originalPrice: 570.00, image: 'Relogio-Akium-Lady-Casual-Feminino-Couro-Cinza-73316_1_set.webp', category: 'relogios', tag: { text: '30% OFF', type: 'discount' } },
  { id: 24, name: 'Relógio Lacoste Feminino Borracha Branca 2001347', price: 413.00, originalPrice: 590.00, image: 'Relogio-Lacoste-Feminino-Borracha-Branca-2001347-84409_1_set.webp', category: 'relogios', tag: { text: '30% OFF', type: 'discount' }, extraOptionsText: '+ OPÇÕES' },
]);
</script>

<style scoped>
.product-page {
  padding: 40px 15px;
  background-color: #fff;
}

.page-title {
  text-align: center;
  font-family: 'Garamond', serif;
  font-weight: 100;
  font-size: 2.5rem;
  margin-bottom: 40px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  max-width: 1400px;
  margin: 0 auto;
}
</style>
