import { createRouter , createWebHistory } from "@ionic/vue-router";
const router = createRouter (
    {history: createWebHistory(),
        routes: [
            {path: "/", name: "Home", component: () => import("../view/Home.vue") },
        ]
    }
)
export default router;