import { createRouter, createWebHistory } from 'vue-router';

import MainView from './components/MainView.vue';
import PlanetDetail from './components/PlanetDetail.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { 
            path: '/', 
            component: MainView, 
            children: [
                { path: ':planet', component: PlanetDetail }
            ]
        },
        { path: '/:notFound(.*)', redirect: '/'}
    ]
});

export default router;