<template>
  <div class="mall-shop-page">
    <div class="back-button" @click="goBack">
      <span class="back-icon">←</span>
      <span class="back-text">返回</span>
    </div>
    <template v-if="sellerLoaded">
      <v-header :seller="seller"></v-header>
      <div class="tab border-1px">
        <div class="tab-item">
          <router-link to="/mall-shop/goods">商品</router-link>
        </div>
        <div class="tab-item">
          <router-link to="/mall-shop/ratings">评论</router-link>
        </div>
        <div class="tab-item">
          <router-link to="/mall-shop/seller">商家</router-link>
        </div>
      </div>
      <keep-alive>
        <router-view :seller="seller"></router-view>
      </keep-alive>
    </template>
    <div v-else class="loading">
      加载中...
    </div>
  </div>
</template>

<script>
  import {urlParse} from 'common/js/util';
  import header from 'components/header/header.vue';
  const response = require('../../common/data/seller.json');

  const ERR_OK = 0;

  export default {
    name: 'MallShop',
    data() {
      return {
        sellerLoaded: false,
        seller: {
          id: (() => {
            let queryParam = urlParse();
            return queryParam.id || this.$route.query.id;
          })(),
          name: '',
          description: '',
          deliveryTime: 0,
          score: 0,
          serviceScore: 0,
          foodScore: 0,
          rankRate: 0,
          minPrice: 0,
          deliveryPrice: 0,
          ratingCount: 0,
          sellCount: 0,
          bulletin: '',
          supports: [],
          avatar: '',
          pics: [],
          infos: []
        }
      };
    },
    created() {
      if (response.errno === ERR_OK) {
        this.seller = Object.assign({}, this.seller, response.data);
        this.sellerLoaded = true;
      } else {
        this.sellerLoaded = true;
      }
    },
    methods: {
      goBack() {
        this.$router.push('/mall');
      }
    },
    components: {
      'v-header': header
    }
  };

</script>

<style lang="stylus" rel="stylesheet/stylus">
  @import "../../common/stylus/mixin.styl"

  .mall-shop-page
    .back-button
      position: fixed
      top: 12px
      left: 12px
      z-index: 100
      display: flex
      align-items: center
      background: rgba(255, 255, 255, 0.9)
      padding: 8px 12px
      border-radius: 20px
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1)
      cursor: pointer
      transition: all 0.2s

      &:hover
        background: #fff
        transform: scale(1.02)

      .back-icon
        font-size: 14px
        color: #4caf50
        margin-right: 4px

      .back-text
        font-size: 13px
        color: #333
        font-weight: 500

    .tab
      display: flex
      width: 100%
      height: 44px
      line-height: 44px
      border-1px(rgba(7, 17, 27, 0.08))
      background: #fff
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04)
      .tab-item
        flex: 1
        text-align: center
        position: relative
        & > a
          display: block
          font-size: 14px
          color: rgb(147, 153, 159)
          text-decoration: none
          transition: color 0.2s, font-weight 0.2s
          font-weight: 500
          &.active
            color: #4caf50
            font-weight: 600
            &:after
              content: ''
              position: absolute
              bottom: 0
              left: 50%
              transform: translateX(-50%)
              width: 32px
              height: 3px
              background: linear-gradient(90deg, #4caf50, #66bb6a)
              border-radius: 2px
</style>
