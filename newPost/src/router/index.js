import routerModel  from '../components/routerModel.vue'
import { createRouter, createWebHistory} from 'vue-router'
const  routes = [
    // {
    //  path:'/',
    // name:'home',
    // component:()=>import('../App.vue')},
    
    {path:'/routerModel',
    name:'RouterModel',
    component:routerModel},
    {   path:'/page2',
        name:'page2',
        component:()=>import('../components/routerModel2.vue')
    }
]
const router = createRouter({
    history:createWebHistory(),
    routes
})
export default router