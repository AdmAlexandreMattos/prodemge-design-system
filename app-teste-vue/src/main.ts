import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";

import { ProdemgeUi } from "prodemge-ui-vue";

const app = createApp(App);

app.use(ProdemgeUi);

app.mount("#app");
