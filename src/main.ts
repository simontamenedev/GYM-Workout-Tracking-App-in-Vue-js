import { createApp } from "vue"
import App from "./App.vue"
import router from "./router"
import "./assests/main.css"
import "./assests/fanta.css"

const app = createApp(App)

app.use(router)

app.mount("#app")
