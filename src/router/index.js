import Vue from 'vue'
import Router from 'vue-router'
import { getToken } from '@/utils/auth'

// 导入页面
import Login from '@/views/Login/Login'
import Home from '@/views/Home/Home'

// 懒加载页面
const Menu = () => import('@/views/System/Menu/Menu')
const Dict = () => import('@/views/System/Dict/Dict')

Vue.use(Router)

// 路由白名单
const whiteList = ['/login']

const router = new Router({
  routes: [
    {
      path: '/',
      redirect: '/home'
    },
    {
      path: '/login',
      name: 'Login',
      component: Login
    },
    {
      path: '/home',
      name: 'Home',
      component: Home,
      redirect: '/home/welcome',
      children: [
        {
          path: 'welcome',
          name: 'Welcome',
          component: () => import('@/views/Home/Welcome')
        },
        {
          path: 'system/menu',
          name: 'Menu',
          component: Menu
        },
        {
          path: 'system/dict',
          name: 'Dict',
          component: Dict
        }
      ]
    }
  ]
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 判断是否有Token
  if (getToken()) {
    if (to.path === '/login') {
      next({ path: '/home' })
    } else {
      next()
    }
  } else {
    // 无Token，判断是否在白名单
    if (whiteList.includes(to.path)) {
      next()
    } else {
      next('/login')
    }
  }
})

export default router