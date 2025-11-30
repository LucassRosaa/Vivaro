<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <button class="close-btn" @click="$emit('close')">&times;</button>
      <h2>INSIRA SEU CEP</h2>
      <form @submit.prevent="submitCep">
        <div class="input-group">
          <input type="text" placeholder="00000-000" v-model="cep" />
          <button type="submit" class="submit-cep-btn">BUSCAR</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const cep = ref('');

defineEmits(['close']);

const submitCep = () => {
  if (cep.value) {
    alert(`CEP ${cep.value} informado!`);
    // Here you would add the logic to handle the CEP
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: #fff;
  padding: 40px;
  border-radius: 8px;
  text-align: center;
  position: relative;
  width: 90%;
  max-width: 450px;
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  font-size: 2rem;
  color: #999;
  cursor: pointer;
}

.modal-content h2 {
  font-family: 'Garamond', serif;
  font-weight: 100;
  font-size: 2rem;
  margin-bottom: 30px;
  letter-spacing: 0.1em;
}

.input-group {
  display: flex;
  gap: 10px;
}

.input-group input {
  flex-grow: 1;
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1.1rem;
  text-align: center;
}

.submit-cep-btn {
  background-color: #333;
  color: #fff;
  border: none;
  padding: 15px 25px;
  border-radius: 4px;
  cursor: pointer;
  text-transform: uppercase;
  font-weight: bold;
  font-family: 'Inter', sans-serif;
  transition: background-color 0.3s ease;
}

.submit-cep-btn:hover {
  background-color: #555;
}
</style>
