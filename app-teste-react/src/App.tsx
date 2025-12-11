import { useState } from "react";
import "./App.css";

// 1. Importar o componente da sua biblioteca
import { UiButton } from "prodemge-ui-react";

function App() {
  return (
    <div>
      <h1>Teste React + Prodemge UI</h1>

      <p>Abaixo está o componente vindo do Stencil:</p>

      <UiButton appearance="primary" onClick={() => alert("Funcionou!")}>
        Clique no React
      </UiButton>

      <br />
      <br />

      <UiButton
        appearance="secondary"
        onClick={() => console.log("Clicou no secundário")}
      >
        Botão Secundário
      </UiButton>
    </div>
  );
}

export default App;
