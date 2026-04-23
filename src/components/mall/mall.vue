<template>
  <div class="mall-page">
    <div class="header">
      <div class="location">
        <span class="location-icon">📍</span>
        <span class="location-text">北京市昌平区</span>
        <span class="arrow-icon">▼</span>
      </div>
      <div class="search-wrapper" @click="showSearch">
        <span class="search-icon">🔍</span>
        <span class="search-placeholder">搜索商品</span>
      </div>
    </div>

    <div class="goods-container">
      <div class="menu-wrapper" ref="menuWrapper">
        <ul>
          <li v-for="(item, index) in goods" class="menu-item" :class="{'current': currentIndex === index}"
              @click="selectMenu(index, $event)">
            <span class="text border-1px">
              <span v-show="item.type > 0" class="icon" :class="classMap[item.type]"></span>{{item.name}}
            </span>
          </li>
        </ul>
      </div>
      <div class="foods-wrapper" ref="foodsWrapper">
        <ul>
          <li v-for="item in goods" class="food-list" ref="foodList">
            <h1 class="title">{{item.name}}</h1>
            <ul>
              <li @click="selectFood(food, $event)" v-for="food in item.foods" class="food-item border-1px">
                <div class="icon">
                  <img width="57" height="57" :src="food.icon">
                </div>
                <div class="content">
                  <h2 class="name">{{food.name}}</h2>
                  <p class="desc">{{food.description}}</p>
                  <div class="extra">
                    <span class="count">月售{{food.sellCount}}份</span><span>好评率{{food.rating}}%</span>
                  </div>
                  <div class="price">
                    <span class="now">￥{{food.price}}</span><span class="old"
                                                                  v-show="food.oldPrice">￥{{food.oldPrice}}</span>
                  </div>
                  <div class="cartcontrol-wrapper">
                    <cartcontrol @add="addFood" :food="food"></cartcontrol>
                  </div>
                </div>
              </li>
            </ul>
          </li>
        </ul>
      </div>
      <shopcart ref="shopcart" :selectFoods="selectFoods" :deliveryPrice="mallSeller.deliveryPrice"
                :minPrice="mallSeller.minPrice" :seller="mallSeller"></shopcart>
    </div>

    <food @add="addFood" :food="selectedFood" ref="food"></food>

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
          <input type="text" class="search-input" placeholder="搜索商品名称" v-model="searchText" @input="onSearch">
          <span class="search-cancel" @click="hideSearch">取消</span>
        </div>
        <div class="search-results" v-if="searchResults.length > 0">
          <div class="result-item" v-for="(result, index) in searchResults" :key="index" @click="selectResult(result)">
            <span class="result-icon">📦</span>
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
import shopcart from 'components/shopcart/shopcart';
import cartcontrol from 'components/cartcontrol/cartcontrol';
import food from 'components/food/food';
const goodsResponse = require('../../common/data/goods.json');

const ERR_OK = 0;

const allGoodsList = [];

export default {
  name: 'Mall',
  data() {
    return {
      goods: [],
      listHeight: [],
      scrollY: 0,
      selectedFood: {},
      searchVisible: false,
      searchText: '',
      searchResults: [],
      hotSearches: ['新鲜草莓', '牛奶', '零食', '蔬菜', '水果'],
      classMap: ['decrease', 'discount', 'special', 'invoice', 'guarantee'],
      mallSeller: {
        deliveryPrice: 3,
        minPrice: 20,
        name: '商城精选'
      }
    };
  },
  computed: {
    currentIndex() {
      for (let i = 0; i < this.listHeight.length; i++) {
        let height1 = this.listHeight[i];
        let height2 = this.listHeight[i + 1];
        if (!height2 || (this.scrollY >= height1 && this.scrollY < height2)) {
          return i;
        }
      }
      return 0;
    },
    selectFoods() {
      let foods = [];
      this.goods.forEach((good) => {
        good.foods.forEach((food) => {
          if (food.count) {
            foods.push(food);
          }
        });
      });
      return foods;
    },
    currentRoute() {
      const path = this.$route.path;
      if (path === '/' || path === '/home') return 'home';
      if (path === '/mall') return 'mall';
      if (path === '/order') return 'order';
      if (path === '/profile') return 'profile';
      return 'mall';
    }
  },
  created() {
    if (goodsResponse.errno === ERR_OK) {
      this.goods = goodsResponse.data;
      this.goods.forEach((good) => {
        good.foods.forEach((food) => {
          allGoodsList.push(food);
        });
      });
      this.$nextTick(() => {
        this._initScroll();
        this._calculateHeight();
      });
    }
  },
  methods: {
    selectMenu(index, event) {
      if (!event._constructed) {
        return;
      }
      let foodList = this.$refs.foodList;
      let el = foodList[index];
      this.foodsScroll.scrollToElement(el, 300);
    },
    selectFood(food, event) {
      if (!event._constructed) {
        return;
      }
      this.selectedFood = food;
      this.$refs.food.show();
    },
    addFood(target) {
      this._drop(target);
    },
    _drop(target) {
      this.$nextTick(() => {
        this.$refs.shopcart.drop(target);
      });
    },
    _initScroll() {
      if (!this.$refs.menuWrapper || !this.$refs.foodsWrapper) {
        return;
      }
      this.meunScroll = new BScroll(this.$refs.menuWrapper, {
        click: true
      });

      this.foodsScroll = new BScroll(this.$refs.foodsWrapper, {
        click: true,
        probeType: 3
      });

      this.foodsScroll.on('scroll', (pos) => {
        this.scrollY = Math.abs(Math.round(pos.y));
      });
    },
    _calculateHeight() {
      let foodList = this.$refs.foodList;
      if (!foodList || foodList.length === 0) {
        return;
      }
      let height = 0;
      this.listHeight.push(height);
      for (let i = 0; i < foodList.length; i++) {
        let item = foodList[i];
        if (item && item.clientHeight) {
          height += item.clientHeight;
        }
        this.listHeight.push(height);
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
      const results = allGoodsList.filter(g =>
        g.name.toLowerCase().includes(keyword)
      ).map(g => ({ ...g, type: 'goods' }));
      this.searchResults = results.slice(0, 10);
    },
    searchHot(item) {
      this.searchText = item;
      this.onSearch();
    },
    selectResult(result) {
      this.hideSearch();
      this.selectedFood = result;
      this.$refs.food.show();
    },
    navigateTo(path) {
      if (path === this.currentRoute) return;
      this.$router.push('/' + path);
    }
  },
  components: {
    shopcart,
    cartcontrol,
    food
  }
};
</script>

<style lang="stylus" rel="stylesheet/stylus">
@import "../../common/stylus/mixin.styl"

.mall-page
  width: 100%
  height: 100vh
  background: #f5f5f5
  display: flex
  flex-direction: column

  .header
    background: linear-gradient(135deg, #4caf50, #66bb6a)
    padding: 12px 16px
    display: flex
    align-items: center
    box-shadow: 0 2px 8px rgba(76, 175, 80, 0.2)
    flex-shrink: 0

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

  .goods-container
    flex: 1
    display: flex
    position: relative
    overflow: hidden
    padding-bottom: 102px

    .shopcart
      bottom: 50px
      z-index: 99

    .menu-wrapper
      flex: 0 0 85px
      width: 85px
      background: #f8f9fa

      .menu-item
        display: table
        height: 56px
        width: 72px
        padding: 0 6px
        line-height: 14px
        position: relative
        transition: all 0.2s ease

        &.current
          position: relative
          z-index: 10
          margin-top: -1px
          background: #fff
          font-weight: 600
          border-radius: 8px 0 0 8px
          box-shadow: -4px 0 12px rgba(0, 0, 0, 0.04)

          &:before
            content: ''
            position: absolute
            left: 0
            top: 0
            bottom: 0
            width: 3px
            background: linear-gradient(180deg, #4caf50, #66bb6a)
            border-radius: 0 2px 2px 0

          .text
            border-none()

        .icon
          display: inline-block
          vertical-align: top
          width: 14px
          height: 14px
          margin-right: 4px
          background-size: 14px 14px
          background-repeat: no-repeat

          &.decrease
            bg-image('../goods/decrease_3')

          &.discount
            bg-image('../goods/discount_3')

          &.guarantee
            bg-image('../goods/guarantee_3')

          &.invoice
            bg-image('../goods/invoice_3')

          &.special
            bg-image('../goods/special_3')

        .text
          display: table-cell
          width: 72px
          vertical-align: middle
          border-1px(rgba(7, 17, 27, 0.05))
          font-size: 12px
          color: #333
          padding: 0 4px

    .foods-wrapper
      flex: 1
      background: #fff
      border-radius: 12px 0 0 0
      margin-left: -4px
      position: relative
      z-index: 5

      .title
        padding-left: 16px
        height: 32px
        line-height: 32px
        border-left: 3px solid #4caf50
        font-size: 12px
        color: #999
        background: #fafafa
        margin: 0
        font-weight: 500

      .food-item
        display: flex
        margin: 16px
        padding-bottom: 16px
        border-1px(rgba(7, 17, 27, 0.06))
        position: relative

        &:last-child
          border-none()
          margin-bottom: 0

        .icon
          flex: 0 0 64px
          margin-right: 12px

          img
            border-radius: 8px
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08)

        .content
          flex: 1
          position: relative

          .name
            margin: 2px 0 6px 0
            height: 16px
            line-height: 16px
            font-size: 15px
            color: #333
            font-weight: 500

          .desc, .extra
            line-height: 12px
            font-size: 11px
            color: #999

          .desc
            line-height: 14px
            margin-bottom: 6px
            display: -webkit-box
            -webkit-line-clamp: 1
            -webkit-box-orient: vertical
            overflow: hidden

          .extra
            .count
              margin-right: 12px

          .price
            font-weight: 600
            line-height: 24px

            .now
              margin-right: 8px
              font-size: 16px
              color: #ff6b6b

            .old
              text-decoration: line-through
              font-size: 11px
              color: #bbb

          .cartcontrol-wrapper
            position: absolute
            right: 0
            bottom: 8px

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
        background: linear-gradient(90deg, #4caf50, #66bb6a)
        border-radius: 0 0 2px 2px
        box-shadow: 0 2px 8px rgba(76, 175, 80, 0.4)

      &.active
        .nav-icon
          transform: scale(1.15)
          animation: bounce 0.4s ease

        .nav-text
          color: #4caf50
          font-weight: 700
          transform: scale(1.05)

      &:hover:not(.active)
        .nav-icon
          transform: scale(1.05)

        .nav-text
          color: #4caf50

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
            box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.3)

          &::placeholder
            color: #999

        .search-cancel
          font-size: 14px
          color: #4caf50
          margin-left: 12px
          cursor: pointer
          padding: 4px 8px
          border-radius: 4px
          transition: background 0.2s

          &:hover
            background: #e8f5e9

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
              background: #4caf50
              color: #fff
              transform: scale(1.02)
</style>