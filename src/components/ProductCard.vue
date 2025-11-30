<template>
  <div class="product-card">
    <div class="product-image-container">
      <img :src="getImageUrl(product.image, product.category)" :alt="product.name">
      <span v-if="product.tag" :class="['tag', product.tag.type]">{{ product.tag.text }}</span>
    </div>
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <div class="price-container">
        <p v-if="product.originalPrice" class="original-price">R$ {{ product.originalPrice.toFixed(2).replace('.', ',') }}</p>
        <p class="product-price">R$ {{ product.price.toFixed(2).replace('.', ',') }}</p>
      </div>
      <p class="product-installments">10x sem juros de R$ {{ (product.price / 10).toFixed(2).replace('.', ',') }}</p>
      <p v-if="product.extraOptionsText" class="extra-options">{{ product.extraOptionsText }}</p>
      <button @click="addToCart" class="add-to-cart-btn">{{ product.buttonText || 'Adicionar ao Carrinho' }}</button>
    </div>
  </div>
</template>

<script setup>
import cart from '@/store/cart';

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
});

const getImageUrl = (imageName, category) => {
  return new URL(`../assets/images/${category}/${imageName}`, import.meta.url).href;
};

const addToCart = () => {
  cart.addItem(props.product);
  alert(`${props.product.name} foi adicionado ao carrinho!`);
};
</script>

<style scoped>
.product-card {
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
  text-align: center;
  font-family: 'Garamond', serif;
  transition: box-shadow 0.3s ease;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.product-card:hover {
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.product-image-container {
  position: relative;
  padding: 15px;
}

.product-image-container img {
  width: 100%;
  height: auto;
  display: block;
}

.tag {
  position: absolute;
  top: 25px;
  left: 50%;
  transform: translateX(-50%);
  padding: 5px 15px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: bold;
  letter-spacing: 0.1em;
}

.tag.launch {
  background-color: #f0e6e0;
  color: #a17d60;
}

.tag.discount {
  background-color: #333;
  color: #fff;
  border-radius: 4px;
}

.product-info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.product-name {
  font-size: 1rem;
  font-weight: normal;
  color: #333;
  margin: 0 0 10px;
  min-height: 40px; /* To keep card height consistent */
}

.price-container {
  margin-bottom: 5px;
}

.original-price {
  text-decoration: line-through;
  color: #999;
  font-size: 0.9rem;
  margin: 0;
}

.product-price {
  font-size: 1.3rem;
  font-weight: bold;
  color: #000;
  margin: 0;
}

.product-installments {
  font-size: 0.9rem;
  color: #666;
  margin: 5px 0 10px;
}

.extra-options {
  font-size: 0.8rem;
  color: #333;
  margin: 10px 0;
  font-weight: bold;
}

.add-to-cart-btn {
  background-color: #333;
  color: #fff;
  border: none;
  padding: 12px 15px;
  border-radius: 4px;
  cursor: pointer;
  text-transform: uppercase;
  font-weight: bold;
  font-family: 'Inter', sans-serif;
  transition: background-color 0.3s ease;
  margin-top: auto; /* Pushes the button to the bottom */
}

.add-to-cart-btn:hover {
  background-color: #555;
}
</style>
