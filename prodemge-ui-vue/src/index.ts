import { App, Plugin } from "vue";
import { defineCustomElements } from "prodemge-ui/loader";

// Exporta os componentes Vue gerados
export * from "./components";

// Cria um plugin do Vue para instalar a biblioteca facilmente
export const ProdemgeUi: Plugin = {
  async install() {
    // Registra os Web Components no navegador
    defineCustomElements();
  },
};
