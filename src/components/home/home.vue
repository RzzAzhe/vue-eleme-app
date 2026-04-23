<template>
  <div class="home">
    <div class="header">
      <div class="location">
        <span class="location-icon">📍</span>
        <span class="location-text">北京市昌平区</span>
        <span class="arrow-icon">▼</span>
      </div>
      <div class="search-wrapper" @click="showSearch">
        <span class="search-icon">🔍</span>
        <span class="search-placeholder">搜索商家、商品名称</span>
      </div>
    </div>

    <div class="content" ref="contentWrapper">
      <div class="categories">
        <div class="category-item" v-for="category in categories" :key="category.id">
          <div class="category-icon" :style="{backgroundColor: category.color}">
            {{category.icon}}
          </div>
          <div class="category-name">{{category.name}}</div>
        </div>
      </div>

      <div class="pinhaofan-section">
        <div class="section-header">
          <span class="section-title">拼好饭</span>
          <span class="section-desc">便宜又好吃，拼单更划算</span>
          <span class="more">查看更多 ></span>
        </div>
        <div class="pinhaofan-list">
          <div class="pinhaofan-item" v-for="item in pinhaofan" :key="item.id">
            <div class="item-tag" :class="'tag-' + item.tag">{{item.tag}}</div>
            <div class="item-image">
              <img :src="item.image" alt="">
            </div>
            <div class="item-info">
              <div class="item-title">{{item.title}}</div>
              <div class="item-desc">{{item.desc}}</div>
              <div class="item-price">
                <span class="now">¥{{item.price}}</span>
                <span class="go">去抢购</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="seller-section">
        <div class="section-header">
          <span class="section-title">附近商家</span>
          <span class="more">查看全部 ></span>
        </div>
        <div class="seller-list">
          <div class="seller-item" v-for="seller in sellers" :key="seller.id" @click="goToSeller(seller)">
            <div class="seller-logo">
              <img :src="seller.logo" alt="">
            </div>
            <div class="seller-info">
              <div class="seller-header">
                <span class="seller-name">{{seller.name}}</span>
                <span class="seller-badge" v-if="seller.tags.includes('品牌')">品牌</span>
              </div>
              <div class="seller-stats">
                <span class="score">★ {{seller.score}}</span>
                <span class="sales">{{seller.sales}}</span>
                <span class="delivery-time">约{{seller.deliveryTime}}分钟</span>
              </div>
              <div class="seller-tags">
                <span class="tag" v-for="(tag, index) in seller.tags" :key="index">{{tag}}</span>
              </div>
              <div class="seller-delivery">
                <span class="delivery-info">
                  起送¥{{seller.minPrice}} | 配送¥{{seller.deliveryPrice}} | {{seller.description}}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-nav">
      <div class="nav-item" :class="{'active': currentRoute === 'home'}" @click="navigateTo('home')">
        <span class="nav-icon">🏠</span>
        <span class="nav-text">首页</span>
        <span class="nav-indicator" v-if="currentRoute === 'home'"></span>
      </div>
      <div class="nav-item" :class="{'active': currentRoute === 'mall'}" @click="navigateTo('mall')">
        <span class="nav-icon">🛍️</span>
        <span class="nav-text">商城</span>
        <span class="nav-indicator" v-if="currentRoute === 'mall'"></span>
      </div>
      <div class="nav-item" :class="{'active': currentRoute === 'order'}" @click="navigateTo('order')">
        <span class="nav-icon">📋</span>
        <span class="nav-text">订单</span>
        <span class="nav-indicator" v-if="currentRoute === 'order'"></span>
      </div>
      <div class="nav-item" :class="{'active': currentRoute === 'profile'}" @click="navigateTo('profile')">
        <span class="nav-icon">👤</span>
        <span class="nav-text">我的</span>
        <span class="nav-indicator" v-if="currentRoute === 'profile'"></span>
      </div>
    </div>

    <div class="search-modal" v-show="searchVisible" @click="hideSearch">
      <div class="search-content" @click.stop>
        <div class="search-header">
          <input type="text" class="search-input" placeholder="搜索商家、商品名称" v-model="searchText" @input="onSearch">
          <span class="search-cancel" @click="hideSearch">取消</span>
        </div>
        <div class="search-results" v-if="searchResults.length > 0">
          <div class="result-item" v-for="(result, index) in searchResults" :key="index" @click="selectResult(result)">
            <span class="result-icon" v-if="result.type === 'seller'">🏪</span>
            <span class="result-icon" v-else>📦</span>
            <span class="result-text">{{result.name}}</span>
          </div>
        </div>
        <div class="search-hot" v-if="searchResults.length === 0 && hotSearches.length > 0">
          <div class="hot-title">热门搜索</div>
          <div class="hot-list">
            <span class="hot-item" v-for="(item, index) in hotSearches" :key="index" @click="searchHot(item)">{{item}}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import BScroll from 'better-scroll';
const response = require('../../common/data/homeData.json');

const ERR_OK = 0;

const allSellers = [
  { id: '1', name: '粥品香坊（回龙观）', type: 'seller' },
  { id: '2', name: '黄焖鸡米饭', type: 'seller' },
  { id: '3', name: '星巴克咖啡', type: 'seller' },
  { id: '4', name: '麦当劳', type: 'seller' },
  { id: '5', name: '肯德基', type: 'seller' }
];

const allGoods = [
  { id: 'g1', name: '皮蛋瘦肉粥', type: 'goods' },
  { id: 'g2', name: '鲜肉大包', type: 'goods' },
  { id: 'g3', name: '麦辣鸡腿堡', type: 'goods' },
  { id: 'g4', name: '薯条', type: 'goods' },
  { id: 'g5', name: '咖啡拿铁', type: 'goods' },
  { id: 'g6', name: '黄焖鸡', type: 'goods' },
  { id: 'g7', name: '炸鸡', type: 'goods' },
  { id: 'g8', name: '汉堡', type: 'goods' },
  { id: 'g9', name: '奶茶', type: 'goods' },
  { id: 'g10', name: '水果沙拉', type: 'goods' }
];

export default {
  name: 'Home',
  data() {
    return {
      categories: [],
      pinhaofan: [],
      sellers: [],
      searchVisible: false,
      searchText: '',
      searchResults: [],
      hotSearches: ['麦当劳', '星巴克', '黄焖鸡', '奶茶', '水果']
    };
  },
  computed: {
    currentRoute() {
      const path = this.$route.path;
      if (path === '/' || path === '/home') return 'home';
      if (path === '/mall') return 'mall';
      if (path === '/order') return 'order';
      if (path === '/profile') return 'profile';
      return 'home';
    }
  },
  created() {
    if (response.errno === ERR_OK) {
      this.categories = response.data.categories;
      this.pinhaofan = response.data.pinhaofan;
      this.sellers = response.data.sellers;
    }
  },
  mounted() {
    this.$nextTick(() => {
      this._initScroll();
    });
  },
  methods: {
    _initScroll() {
      if (this.$refs.contentWrapper) {
        this.contentScroll = new BScroll(this.$refs.contentWrapper, {
          click: true,
          probeType: 3
        });
      }
    },
    showSearch() {
      this.searchVisible = true;
      this.searchText = '';
      this.searchResults = [];
    },
    hideSearch() {
      this.searchVisible = false;
      this.searchText = '';
      this.searchResults = [];
    },
    onSearch() {
      if (!this.searchText || this.searchText.trim() === '') {
        this.searchResults = [];
        return;
      }
      const keyword = this.searchText.toLowerCase();
      const sellerResults = allSellers.filter(s =>
        s.name.toLowerCase().includes(keyword)
      ).map(s => ({ ...s }));
      const goodsResults = allGoods.filter(g =>
        g.name.toLowerCase().includes(keyword)
      ).map(g => ({ ...g }));
      this.searchResults = [...sellerResults, ...goodsResults].slice(0, 10);
    },
    searchHot(item) {
      this.searchText = item;
      this.onSearch();
    },
    selectResult(result) {
      if (result.type === 'seller') {
        this.hideSearch();
        this.$router.push({
          path: '/shop',
          query: { id: result.id }
        });
      } else {
        console.log('搜索商品：' + result.name);
      }
    },
    goToSeller(seller) {
      this.$router.push({
        path: '/shop',
        query: { id: seller.id }
      });
    },
    navigateTo(path) {
      if (path === this.currentRoute) return;
      this.$router.push('/' + path);
    }
  }
};
</script>

<style lang="stylus" rel="stylesheet/stylus">
@import "../../common/stylus/mixin.styl"

.home
  width: 100%
  height: 100vh
  background: #f5f5f5
  display: flex
  flex-direction: column

  .header
    background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
    padding: 12px 16px
    display: flex
    align-items: center
    box-shadow: 0 2px 8px rgba(255, 107, 107, 0.2)

    .location
      display: flex
      align-items: center
      margin-right: 12px

      .location-icon
        font-size: 16px
        margin-right: 4px

      .location-text
        font-size: 14px
        color: #fff
        font-weight: 500

      .arrow-icon
        font-size: 10px
        color: #fff
        margin-left: 4px
        opacity: 0.8

    .search-wrapper
      flex: 1
      background: #fff
      border-radius: 18px
      padding: 8px 16px
      display: flex
      align-items: center
      cursor: pointer
      transition: all 0.2s

      &:hover
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1)

      .search-icon
        font-size: 14px
        margin-right: 8px

      .search-placeholder
        font-size: 13px
        color: #999

  .content
    flex: 1
    overflow: hidden
    padding-bottom: 50px

    .categories
      background: #fff
      padding: 16px
      margin-bottom: 12px
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04)

      .category-item
        display: inline-block
        width: 25%
        text-align: center
        margin-bottom: 12px
        cursor: pointer
        transition: transform 0.2s

        &:hover
          transform: scale(1.05)

        .category-icon
          width: 48px
          height: 48px
          border-radius: 12px
          margin: 0 auto 8px
          display: flex
          align-items: center
          justify-content: center
          font-size: 24px
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.08)

        .category-name
          font-size: 12px
          color: #333
          font-weight: 500

    .pinhaofan-section
      background: #fff
      margin-bottom: 12px
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04)

      .section-header
        padding: 12px 16px
        display: flex
        align-items: center
        border-bottom: 1px solid #f0f0f0

        .section-title
          font-size: 16px
          font-weight: 600
          color: #333
          margin-right: 8px

        .section-desc
          font-size: 12px
          color: #ff6b6b
          background: #fff0f0
          padding: 2px 6px
          border-radius: 4px

        .more
          margin-left: auto
          font-size: 12px
          color: #999

      .pinhaofan-list
        padding: 16px
        display: flex
        justify-content: space-between

        .pinhaofan-item
          flex: 1
          margin: 0 4px
          background: #fff
          border-radius: 12px
          overflow: hidden
          position: relative
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08)
          cursor: pointer
          transition: transform 0.2s, box-shadow 0.2s

          &:hover
            transform: translateY(-2px)
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12)

          .item-tag
            position: absolute
            top: 0
            left: 0
            padding: 2px 8px
            font-size: 10px
            color: #fff
            border-radius: 0 0 6px 0
            z-index: 10

            &.tag-爆款
              background: linear-gradient(135deg, #ff6b6b, #ff8e8e)

            &.tag-优惠
              background: linear-gradient(135deg, #4ecdc4, #44a08d)

            &.tag-新人
              background: linear-gradient(135deg, #f093fb, #f5576c)

          .item-image
            width: 100%
            height: 80px
            overflow: hidden

            img
              width: 100%
              height: 100%
              object-fit: cover

          .item-info
            padding: 8px

            .item-title
              font-size: 13px
              font-weight: 600
              color: #333
              margin-bottom: 4px
              overflow: hidden
              text-overflow: ellipsis
              white-space: nowrap

            .item-desc
              font-size: 11px
              color: #999
              margin-bottom: 6px

            .item-price
              display: flex
              align-items: center
              justify-content: space-between

              .now
                font-size: 15px
                font-weight: 600
                color: #ff6b6b

              .go
                font-size: 10px
                color: #fff
                background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
                padding: 2px 8px
                border-radius: 10px

    .seller-section
      background: #fff
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04)

      .section-header
        padding: 12px 16px
        display: flex
        align-items: center
        justify-content: space-between
        border-bottom: 1px solid #f0f0f0

        .section-title
          font-size: 16px
          font-weight: 600
          color: #333

        .more
          font-size: 12px
          color: #999

      .seller-list
        .seller-item
          padding: 16px
          display: flex
          border-bottom: 1px solid #f5f5f5
          cursor: pointer
          transition: background 0.2s

          &:hover
            background: #fafafa

          &:last-child
            border-bottom: none

          .seller-logo
            width: 64px
            height: 64px
            border-radius: 8px
            overflow: hidden
            margin-right: 12px
            flex-shrink: 0
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08)

            img
              width: 100%
              height: 100%
              object-fit: cover

          .seller-info
            flex: 1
            min-width: 0

            .seller-header
              display: flex
              align-items: center
              margin-bottom: 6px

              .seller-name
                font-size: 15px
                font-weight: 600
                color: #333
                overflow: hidden
                text-overflow: ellipsis
                white-space: nowrap

              .seller-badge
                font-size: 10px
                color: #fff
                background: linear-gradient(135deg, #4ecdc4, #44a08d)
                padding: 2px 6px
                border-radius: 4px
                margin-left: 6px

            .seller-stats
              display: flex
              align-items: center
              margin-bottom: 6px

              .score
                font-size: 12px
                color: #ff9800
                font-weight: 500
                margin-right: 12px

              .sales
                font-size: 11px
                color: #999
                margin-right: 12px

              .delivery-time
                font-size: 11px
                color: #999

            .seller-tags
              display: flex
              flex-wrap: wrap
              margin-bottom: 6px

              .tag
                font-size: 10px
                color: #666
                background: #f5f5f5
                padding: 2px 6px
                border-radius: 4px
                margin-right: 6px
                margin-bottom: 4px

            .seller-delivery
              .delivery-info
                font-size: 11px
                color: #999

  .bottom-nav
    position: fixed
    bottom: 0
    left: 0
    right: 0
    height: 50px
    background: #fff
    display: flex
    align-items: center
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04)
    z-index: 100

    .nav-item
      flex: 1
      display: flex
      flex-direction: column
      align-items: center
      justify-content: center
      cursor: pointer
      transition: all 0.2s
      padding: 4px 0
      position: relative

      .nav-icon
        font-size: 20px
        margin-bottom: 2px
        transition: transform 0.2s, color 0.2s

      .nav-text
        font-size: 10px
        color: #999
        transition: color 0.2s, font-weight 0.2s

      .nav-indicator
        position: absolute
        top: 0
        left: 50%
        transform: translateX(-50%)
        width: 32px
        height: 3px
        background: linear-gradient(90deg, #ff6b6b, #ff8e8e)
        border-radius: 0 0 2px 2px
        box-shadow: 0 2px 8px rgba(255, 107, 107, 0.4)

      &.active
        .nav-icon
          transform: scale(1.15)
          animation: bounce 0.4s ease

        .nav-text
          color: #ff6b6b
          font-weight: 700
          transform: scale(1.05)

      &:hover:not(.active)
        .nav-icon
          transform: scale(1.05)

        .nav-text
          color: #ff6b6b

      &:active
        .nav-icon
          transform: scale(0.95)

  @keyframes bounce
    0%
      transform: scale(1.15)
    50%
      transform: scale(1.25)
    100%
      transform: scale(1.15)

  .search-modal
    position: fixed
    top: 0
    left: 0
    right: 0
    bottom: 0
    background: rgba(0, 0, 0, 0.5)
    z-index: 1000
    display: flex
    flex-direction: column
    backdrop-filter: blur(2px)

    .search-content
      background: #fff
      width: 100%

      .search-header
        display: flex
        align-items: center
        padding: 12px 16px
        border-bottom: 1px solid #f0f0f0

        .search-input
          flex: 1
          height: 36px
          background: #f5f5f5
          border: none
          border-radius: 18px
          padding: 0 16px
          font-size: 14px
          outline: none
          transition: box-shadow 0.2s

          &:focus
            box-shadow: 0 0 0 2px rgba(255, 107, 107, 0.3)

          &::placeholder
            color: #999

        .search-cancel
          font-size: 14px
          color: #ff6b6b
          margin-left: 12px
          cursor: pointer
          padding: 4px 8px
          border-radius: 4px
          transition: background 0.2s

          &:hover
            background: #fff0f0

      .search-results
        max-height: 300px
        overflow-y: auto

        .result-item
          display: flex
          align-items: center
          padding: 12px 16px
          border-bottom: 1px solid #f5f5f5
          cursor: pointer
          transition: background 0.2s

          &:hover
            background: #fafafa

          .result-icon
            font-size: 16px
            margin-right: 12px
            width: 24px
            height: 24px
            display: flex
            align-items: center
            justify-content: center
            background: #f5f5f5
            border-radius: 6px

          .result-text
            font-size: 14px
            color: #333

      .search-hot
        padding: 16px

        .hot-title
          font-size: 14px
          font-weight: 600
          color: #333
          margin-bottom: 12px

        .hot-list
          display: flex
          flex-wrap: wrap

          .hot-item
            font-size: 12px
            color: #666
            background: #f5f5f5
            padding: 6px 12px
            border-radius: 16px
            margin-right: 8px
            margin-bottom: 8px
            cursor: pointer
            transition: all 0.2s

            &:hover
              background: #ff6b6b
              color: #fff
              transform: scale(1.02)
</style>
