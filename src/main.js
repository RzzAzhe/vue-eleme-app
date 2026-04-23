import Vue from 'vue';
import VueRouter from 'vue-router';
import VueResource from 'vue-resource';
import App from './App';
import home from 'components/home/home';
import mall from 'components/mall/mall';
import mallShop from 'components/mall-shop/mall-shop';
import order from 'components/order/order';
import profile from 'components/profile/profile';
import shop from 'components/shop/shop';
import goods from 'components/goods/goods';
import ratings from 'components/ratings/ratings';
import seller from 'components/seller/seller';
import payment from 'components/payment/payment';

import 'common/stylus/index.styl';

Vue.use(VueRouter);
Vue.use(VueResource);

const routes = [{
  path: '/',
  component: home
}, {
  path: '/home',
  component: home
}, {
  path: '/mall',
  component: mall
}, {
  path: '/mall-shop',
  component: mallShop,
  redirect: '/mall-shop/goods',
  children: [{
    path: 'goods',
    component: goods
  }, {
    path: 'ratings',
    component: ratings
  }, {
    path: 'seller',
    component: seller
  }]
}, {
  path: '/order',
  component: order
}, {
  path: '/profile',
  component: profile
}, {
  path: '/shop',
  component: shop,
  redirect: '/shop/goods',
  children: [{
    path: 'goods',
    component: goods
  }, {
    path: 'ratings',
    component: ratings
  }, {
    path: 'seller',
    component: seller
  }]
}, {
  path: '/payment',
  name: 'payment',
  component: payment
}];

const router = new VueRouter({
  linkActiveClass: 'active',
  routes
});

/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  render: h => h(App)
});
