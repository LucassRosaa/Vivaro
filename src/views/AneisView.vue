<template>
  <main class="product-page">
    <h1 class="page-title">Anéis</h1>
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
  { id: 1, name: 'Anel Royale em Ouro Amarelo 18k com Diamantes 0,06ct', price: 18690.00, image: 'Anel-Royale-em-Ouro-Amarelo-18k-com-Diamantes-0-06ct-114197_2_set.webp', category: 'aneis', isLaunch: true },
  { id: 2, name: 'Anel Royale em Ouro Amarelo 18k com Diamantes 0,04ct', price: 12990.00, image: 'Anel-Royale-em-Ouro-Amarelo-18k-com-Diamantes-0-04ct-114172_2_set.webp', category: 'aneis', isLaunch: true },
  { id: 3, name: 'Anel Royale em Ouro Amarelo 18k com Diamantes 0,16ct', price: 27890.00, image: 'Anel-Royale-em-Ouro-Amarelo-18k-com-Diamantes-0-16ct-114170_2_set.webp', category: 'aneis', isLaunch: true },
  { id: 4, name: 'Anel Palace em Prata 925 com Safira Incolor, Negra e Laranja', price: 1790.00, image: 'Anel-Palace-em-Prata-925-e-Ouro-Amarelo-18k-com-Safira-Incolor-Negra-e-Laranja-113698_1_set.webp', category: 'aneis', isLaunch: true },
  { id: 5, name: 'Anel Palace em Prata 925 e Ouro Amarelo 18k com Safira Incolor...', price: 2890.00, image: 'Anel-Palace-em-Prata-925-e-Ouro-Amarelo-18k-com-Safira-Incolor-Negra-e-Laranja-113699_1_set.webp', category: 'aneis', isLaunch: false },
  { id: 6, name: 'Anel Palace em Prata 925 e Ouro Amarelo 18k com Safira Incolor...', price: 4390.00, image: 'Anel-Palace-em-Prata-925-e-Ouro-Amarelo-18k-com-Safira-Incolor-Negra-e-Laranja-113700_1_set.webp', category: 'aneis', isLaunch: false },
  { id: 7, name: 'Anel Majestá em Ouro Amarelo 18k com Diamantes 0,39ct', price: 12990.00, image: 'Anel-Majesta-em-Ouro-Amarelo-18k-com-Diamantes-0-391ct-113708_hover.webp', category: 'aneis', isLaunch: false },
  { id: 8, name: 'Anel Majestá em Ouro Amarelo 18k com Diamantes 0,662ct', price: 19990.00, image: 'Anel-Majesta-em-Ouro-Amarelo-18k-com-Diamantes-0-662ct-113710_hover.webp', category: 'aneis', isLaunch: false },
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
