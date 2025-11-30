<template>
  <main class="product-page">
    <h1 class="page-title">Colares</h1>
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
  { id: 17, name: 'Colar Royale em Ouro Amarelo 18k com Diamante 0,11ct, 50cm', price: 109990.00, image: 'Colar-Royale-em-Ouro-Amarelo-18k-com-Diamante-0-11ct-50cm-114173_2_set.webp', category: 'colares', tag: { text: 'LANÇAMENTO', type: 'launch' } },
  { id: 18, name: 'Colar Royale em Ouro Amarelo 18k com Diamante 0,06ct, 45cm', price: 65890.00, image: 'Colar-Royale-em-Ouro-Amarelo-18k-com-Diamante-0-06ct-45cm-114163_1_set.webp', category: 'colares', tag: { text: 'LANÇAMENTO', type: 'launch' } },
  { id: 19, name: 'Colar Palace em Prata 925 e Ouro Amarelo 18k com Safira Incolor...', price: 28990.00, image: 'Colar-Palace-em-Prata-925-e-Ouro-Amarelo-18k-com-Safira-Incolor-Negra-e-Laranja-45cm-113695_1_set.webp', category: 'colares', tag: { text: 'LANÇAMENTO', type: 'launch' } },
  { id: 20, name: 'Colar Majestá em Ouro Amarelo 18k com Diamantes 2,841ct, 40cm', price: 79990.00, image: 'Colar-Majesta-em-Ouro-Amarelo-18k-com-Diamantes-2-841ct-40cm-113648_1_set.webp', category: 'colares', tag: { text: 'LANÇAMENTO', type: 'launch' } },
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
