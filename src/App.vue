<template>
  <div>
    <v-header :seller="seller"></v-header>
    <div class="tab border-1px">
      <div class="tab-item">
        <router-link to="/goods">商品</router-link>
      </div>
      <div class="tab-item">
        <router-link to="/ratings">评论</router-link>
      </div>
      <div class="tab-item">
        <router-link to="/seller">商家</router-link>
      </div>
    </div>
    <keep-alive>
      <router-view :seller="seller"></router-view>
    </keep-alive>
  </div>
</template>

<script>
  import {urlParse} from 'common/js/util';
  import header from 'components/header/header.vue';
  const response = require('./common/data/seller.json');

  const ERR_OK = 0;

  export default {
    data() {
      return {
        seller: {
          id: (() => {
            let queryParam = urlParse();
            return queryParam.id;
          })()
        }
      };
    },
    created() {
      // this.$http.get('/api/seller?id=' + this.seller.id).then((response) => {
      //   response = response.body;
      //   if (response.errno === ERR_OK) {
      //     this.seller = Object.assign({}, this.seller, response.data);
      //   }
      // });
      if (response.errno === ERR_OK) {
        this.seller = Object.assign({}, this.seller, response.data);
      }
    },
    components: {
      'v-header': header
    }
  };

</script>

<style lang="stylus" rel="stylesheet/stylus">
  @import "./common/stylus/mixin.styl"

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
          color: #ff6b6b
          font-weight: 600
          &:after
            content: ''
            position: absolute
            bottom: 0
            left: 50%
            transform: translateX(-50%)
            width: 32px
            height: 3px
            background: linear-gradient(90deg, #ff6b6b, #ff8e8e)
            border-radius: 2px
</style>
