<template>
  <main class="contact-page">
    <div class="contact-container">
      <h1>Entre em Contato</h1>
      <p>Tem alguma dúvida ou sugestão? Preencha o formulário abaixo e nossa equipe entrará em contato com você.</p>
      <form @submit.prevent="handleSubmit" class="contact-form">
        <div class="form-group">
          <label for="name">Nome Completo</label>
          <input type="text" id="name" v-model="form.name" required>
        </div>
        <div class="form-group">
          <label for="email">E-mail</label>
          <input type="email" id="email" v-model="form.email" required>
        </div>
        <div class="form-group">
          <label for="phone">Telefone</label>
          <input type="tel" id="phone" v-model="form.phone">
        </div>
        <div class="form-group">
          <label for="message">Dúvida ou Solicitação</label>
          <textarea id="message" v-model="form.message" rows="6" required></textarea>
        </div>
        <button type="submit" class="submit-btn">Enviar</button>
      </form>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';

const form = ref({
  name: '',
  email: '',
  phone: '',
  message: ''
});

const handleSubmit = () => {
  // Here you would typically handle the form submission,
  // for example, by sending the data to a server.
  console.log('Form submitted:', form.value);
  alert(`Obrigado, ${form.value.name}. Sua mensagem foi enviada com sucesso!`);
  
  // Reset form
  form.value = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };
};
</script>

<style scoped>
.contact-page {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 40px 15px;
  font-family: 'Garamond', serif;
  background-color: #f9f9f9;
  min-height: calc(100vh - 200px); /* Adjust based on header/footer height */
}

.contact-container {
  width: 100%;
  max-width: 700px;
  background-color: #fff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  text-align: center;
}

h1 {
  font-family: 'Times New Roman', Times, serif;
  font-weight: 100;
  font-size: 3rem;
  margin-bottom: 15px;
  color: #333;
}

p {
  color: #666;
  margin-bottom: 30px;
  line-height: 1.6;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  text-align: left;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 8px;
  font-weight: bold;
  color: #444;
  font-size: 14px;
  text-transform: uppercase;
}

.form-group input,
.form-group textarea {
  padding: 12px 15px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-family: 'Garamond', serif;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #F09C75;
  box-shadow: 0 0 0 2px rgba(240, 156, 117, 0.2);
}

.submit-btn {
  padding: 15px 20px;
  background-color: #F09C75;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-family: 'Garamond', serif;
  font-size: 1.1rem;
  font-weight: bold;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-top: 10px;
}

.submit-btn:hover {
  background-color: #d98c6a;
}
</style>