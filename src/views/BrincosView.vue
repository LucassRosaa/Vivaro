<template>
  <main class="product-page">
    <h1 class="page-title">Brincos</h1>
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
  { id: 13, name: 'Argola Palace em Prata 925 com Safira Incolor, Negra e Laranja', price: 1590.00, image: 'Argola-Palace-em-Prata-925-e-Ouro-Amarelo-18k-com-Safira-Incolor-Negra-e-Laranja-113696_1_set.webp', category: 'brincos', tag: { text: 'LANÇAMENTO', type: 'launch' } },
  { id: 14, name: 'Argola Palace em Prata 925 e Ouro Amarelo 18k com Safira...', price: 5490.00, image: 'Argola-Palace-em-Prata-925-e-Ouro-Amarelo-18k-com-Safira-Incolor-Negra-e-Laranja-113697_1_set.webp', category: 'brincos', tag: { text: 'LANÇAMENTO', type: 'launch' } },
  { id: 15, name: 'Brinco Ginger em Prata 925 com Citrino, Quartzo Fumê e...', price: 954.00, originalPrice: 1590.00, image: 'Brinco-Ginger-em-Prata-925-com-Citrino-Quartzo-Fume-e-Topazios-Incolores-111909_1_set.webp', category: 'brincos', tag: { text: '40% OFF', type: 'discount' } },
  { id: 16, name: 'Brinco Marine em Prata 925 com Ametistas Roxa e Topázio...', price: 999.00, image: 'Brinco-Marine-em-Prata-925-com-Ametistas-Roxa-e-Topazio-Incolor-383_1_set.webp', category: 'brincos', tag: { text: '40% OFF', type: 'discount' }, extraOptionsText: '+ OPÇÕES DE CORES', buttonText: 'COMPRAR' },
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
