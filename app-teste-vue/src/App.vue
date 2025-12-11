<script setup lang="ts">
// Importar para garantir tipagem (opcional, mas recomendado)
import { UiButton } from "prodemge-ui-vue";

const handleVueClick = () => {
  alert("Vue capturou o clique! 🖖");
};
</script>

<template>
  <div>
    <h1>Teste Vue + Prodemge UI</h1>

    <p>Abaixo está o componente vindo do Stencil:</p>

    <UiButton appearance="primary" @click="handleVueClick">
      Clique no Vue
    </UiButton>

    <br /><br />

    <UiButton appearance="secondary" @click="handleVueClick">
      Botão Secundário
    </UiButton>
  </div>
</template>

<style scoped>
.teste-container {
  text-align: center;
  padding: 50px;
}
</style>
