<template>
  <section class="category-grid-section">
    <div class="section-title">
      <h2>JOIAS VIVARO</h2>
      <p>COM ATÉ 50% OFF</p>
    </div>
    <div class="category-grid">
      <div v-for="category in categories" :key="category.name" class="category-item">
        <router-link :to="category.link">
          <div class="image-container">
            <img :src="getImageUrl(category.image)" :alt="category.name">
          </div>
          <h3>{{ category.name }}</h3>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const categories = ref([
  { name: 'Anéis', image: 'Anéis Vivaro.webp', link: '/aneis' },
  { name: 'Pulseiras', image: 'Pulseiras Vivaro.webp', link: '/pulseiras' },
  { name: 'Brincos', image: 'Brincos Vivaro.webp', link: '/brincos' },
  { name: 'Colares', image: 'Colares Vivaro.webp', link: '/colares' },
  { name: 'Relógios', image: 'Relógios Vivaro.webp', link: '/relogios' }
]);

const getImageUrl = (imageName) => {
  // This is how Vite handles static assets in src
  return new URL(`../assets/images/${imageName}`, import.meta.url).href;
};
</script>

<style scoped>
.category-grid-section {
  padding: 60px 20px;
  text-align: center;
  font-family: 'Garamond', serif;
}

.section-title h2 {
  font-family: 'Times New Roman', Times, serif;
  font-size: 2.5rem;
  font-weight: 100;
  letter-spacing: 0.1em;
  margin: 0;
}

.section-title p {
  font-size: 1rem;
  letter-spacing: 0.2em;
  margin: 10px 0 40px;
  color: #555;
}

.section-title::after {
  content: '';
  display: block;
  width: 60px;
  height: 1px;
  background-color: #ccc;
  margin: 20px auto 40px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
  max-width: 1400px;
  margin: 0 auto;
}

.category-item a {
  text-decoration: none;
  color: #333;
  display: block;
}

.image-container {
  background-color: #000;
  padding: 20px;
  transition: transform 0.3s ease;
}

.category-item:hover .image-container {
  transform: scale(1.05);
}

.category-item img {
  width: 100%;
  height: auto;
  display: block;
}

.category-item h3 {
  margin-top: 15px;
  font-size: 1.2rem;
  font-weight: normal;
}
</style>
