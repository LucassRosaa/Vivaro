<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="social-links">
        <a href="https://instagram.com" target="_blank" aria-label="Instagram"><Instagram :size="24" /></a>
        <a href="https://facebook.com" target="_blank" aria-label="Facebook"><Facebook :size="24" /></a>
      </div>
      <p>&copy; 2025 Vivaro. Todos os direitos reservados.</p>
      <div class="footer-links">
        <router-link to="/about">Sobre Nós</router-link>
        <router-link to="/contact">Contato</router-link>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Instagram, Facebook } from 'lucide-vue-next';
</script>

<style scoped>
.footer {
  background-color: #333;
  color: white;
  padding: 2rem;
  text-align: center;
  margin-top: auto; /* Empurra o footer para o final da página */
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.social-links {
  display: flex;
  gap: 1.5rem;
}

.social-links a {
  color: white;
  transition: color 0.3s ease;
}

.social-links a:hover {
  color: #F09C75;
}

.footer-links {
  display: flex;
  gap: 1.5rem;
}

.footer-links a {
  color: white;
  text-decoration: none;
  font-weight: bold;
}

.footer-links a:hover {
  text-decoration: underline;
}
</style>
