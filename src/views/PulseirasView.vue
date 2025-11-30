<template>
  <main class="product-page">
    <h1 class="page-title">Pulseiras</h1>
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
  { id: 9, name: 'Pulseira Palace em Prata 925 e Ouro Amarelo 18k com Safira...', price: 13990.00, image: 'Pulseira-Palece-em-Prata-925-e-Ouro-Amarelo-18k-com-Safira-Incolor-Negra-e-Laranja-113694_1_set.webp', category: 'pulseiras', tag: { text: 'LANÇAMENTO', type: 'launch' } },
  { id: 10, name: 'Pulseira Palace em Prata 925 e Ouro Amarelo 18k com Safira...', price: 13990.00, image: 'Pulseira-Palace-em-Prata-925-e-Ouro-Amarelo-18k-com-Safira-Incolor-Negra-e-Laranja-113754_1_set.webp', category: 'pulseiras', tag: { text: 'LANÇAMENTO', type: 'launch' } },
  { id: 11, name: 'Pulseira Viena em Prata 925', price: 774.00, originalPrice: 1290.00, image: 'Pulseira-Viena-em-Prata-925-1883_1_set.webp', category: 'pulseiras', tag: { text: '40% OFF', type: 'discount' } },
  { id: 12, name: 'Pulseira Cristal em Prata 925 com Topázios Incolores', price: 450.00, originalPrice: 750.00, image: 'Pulseira-Cristal-em-Prata-925-com-Topazios-Incolores-54540_hover.webp', category: 'pulseiras', tag: { text: '40% OFF', type: 'discount' } },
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
