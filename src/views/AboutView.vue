<template>
  <main class="about-page">
    <div class="about-container">
      <h1 class="page-title">Sobre a Vivaro</h1>
      
      <section class="about-section">
        <h2>Nossa História</h2>
        <p>
          Fundada em 1962, a Vivaro nasceu do sonho de criar joias que não fossem apenas adornos, mas símbolos de momentos inesquecíveis. Com um pequeno ateliê familiar, começamos a nossa jornada, dedicando-nos à arte da ourivesaria com paixão e precisão. Ao longo das décadas, crescemos e nos tornamos uma das joalherias mais renomadas do país, mas nunca perdemos a essência que nos definiu desde o início: a busca incansável pela perfeição em cada detalhe.
        </p>
      </section>

      <section class="about-section">
        <h2>Nossa Missão</h2>
        <p>
          Nossa missão é eternizar emoções. Acreditamos que cada joia conta uma história e celebra um capítulo importante na vida de nossos clientes. Por isso, nos empenhamos em oferecer peças com design atemporal, materiais da mais alta qualidade e um serviço que transforme a compra de uma joia em uma experiência memorável e significativa.
        </p>
      </section>

      <section class="about-section values-section">
        <h2>Nossos Valores</h2>
        <ul>
          <li><strong>Excelência:</strong> Comprometimento com a mais alta qualidade, desde a escolha das gemas até o acabamento final de cada peça.</li>
          <li><strong>Tradição e Inovação:</strong> Honramos as técnicas clássicas da joalheria enquanto abraçamos o design contemporâneo e as novas tecnologias.</li>
          <li><strong>Confiança:</strong> Construímos relações duradouras com nossos clientes, baseadas na transparência, ética e respeito.</li>
          <li><strong>Paixão:</strong> Somos apaixonados pelo que fazemos e acreditamos no poder de uma joia para inspirar e encantar.</li>
        </ul>
      </section>
    </div>
  </main>
</template>

<style scoped>
.about-page {
  padding: 60px 15px;
  background-color: #f9f9f9;
  font-family: 'Inter', sans-serif;
  line-height: 1.8;
}

.about-container {
  max-width: 800px;
  margin: 0 auto;
  background-color: #fff;
  padding: 50px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.page-title {
  text-align: center;
  font-family: 'Garamond', serif;
  font-weight: 100;
  font-size: 3rem;
  margin-bottom: 50px;
  color: #333;
}

.about-section {
  margin-bottom: 40px;
}

.about-section h2 {
  font-family: 'Garamond', serif;
  font-weight: bold;
  font-size: 1.8rem;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.about-section p {
  color: #555;
  font-size: 1.1rem;
}

.values-section ul {
  list-style: none;
  padding: 0;
}

.values-section li {
  color: #555;
  font-size: 1.1rem;
  margin-bottom: 15px;
}

.values-section li strong {
  color: #333;
}
</style>
