import { createRouter, createWebHistory } from 'vue-router';

import App from './App.vue';
import PlanetDetail from './components/PlanetDetail.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { 
            path: '/', 
            component: App, 
            children: [
                { path: ':planet', component: PlanetDetail }
            ]
        },
        { path: '/:notFound(.*)', redirect: '/'}
    ]
});

export default router;