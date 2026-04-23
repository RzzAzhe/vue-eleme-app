<template>
  <div class="order-page">
    <div class="header">
      <span class="header-title">我的订单</span>
    </div>
    
    <div class="order-tabs">
      <div class="tab-item" :class="{'active': currentTab === 'all'}" @click="switchTab('all')">
        全部
      </div>
      <div class="tab-item" :class="{'active': currentTab === 'pending'}" @click="switchTab('pending')">
        待付款
      </div>
      <div class="tab-item" :class="{'active': currentTab === 'progress'}" @click="switchTab('progress')">
        进行中
      </div>
      <div class="tab-item" :class="{'active': currentTab === 'completed'}" @click="switchTab('completed')">
        已完成
      </div>
    </div>

    <div class="content" ref="contentWrapper">
      <template v-if="filteredOrders.length > 0">
        <div class="order-item" v-for="order in filteredOrders" :key="order.id">
          <div class="order-header">
            <div class="shop-info">
              <img :src="order.shopLogo" class="shop-logo" alt="">
              <span class="shop-name">{{order.shopName}}</span>
            </div>
            <span class="order-status" :class="'status-' + order.status">{{order.statusText}}</span>
          </div>
          
          <div class="order-goods">
            <div class="goods-item" v-for="(item, index) in order.goods" :key="index">
              <img :src="item.image" class="goods-img" alt="">
              <div class="goods-info">
                <div class="goods-name">{{item.name}}</div>
                <div class="goods-price">¥{{item.price}} x {{item.quantity}}</div>
              </div>
            </div>
            <div v-if="order.goods.length > 2" class="more-goods">
              共{{order.goods.length}}件商品
            </div>
          </div>
          
          <div class="order-footer">
            <div class="order-time">
              <span class="time-text">{{order.orderTime}}</span>
            </div>
            <div class="order-actions">
              <span class="total-price">合计：<span class="price">¥{{order.totalPrice}}</span></span>
              <template v-if="order.status === 'pending'">
                <button class="btn btn-cancel">取消订单</button>
                <button class="btn btn-pay">去支付</button>
              </template>
              <template v-else-if="order.status === 'progress'">
                <button class="btn btn-track">查看配送</button>
              </template>
              <template v-else-if="order.status === 'completed'">
                <button class="btn btn-again">再来一单</button>
                <button class="btn btn-comment">评价</button>
              </template>
            </div>
          </div>
        </div>
      </template>
      
      <div v-else class="empty-state">
        <div class="empty-icon">📋</div>
        <div class="empty-text">暂无相关订单</div>
        <button class="btn-go-shopping" @click="goShopping">去逛逛</button>
      </div>
    </div>

    <div class="bottom-nav">
      <div class="nav-item" @click="navigateTo('home')">
        <span class="nav-icon">🏠</span>
        <span class="nav-text">首页</span>
      </div>
      <div class="nav-item" @click="navigateTo('mall')">
        <span class="nav-icon">🛍️</span>
        <span class="nav-text">商城</span>
      </div>
      <div class="nav-item active">
        <span class="nav-icon">📋</span>
        <span class="nav-text">订单</span>
      </div>
      <div class="nav-item" @click="navigateTo('profile')">
        <span class="nav-icon">👤</span>
        <span class="nav-text">我的</span>
      </div>
    </div>
  </div>
</template>

<script>
import BScroll from 'better-scroll';

const orderData = [
  {
    id: '1',
    shopName: '粥品香坊（回龙观）',
    shopLogo: 'http://static.galileo.xiaojukeji.com/static/tms/seller_avatar_256px.jpg',
    status: 'completed',
    statusText: '已完成',
    orderTime: '2026-04-22 12:30',
    totalPrice: 45.6,
    goods: [
      {
        name: '皮蛋瘦肉粥',
        price: 18,
        quantity: 2,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E7%9A%AE%E8%9B%8B%E7%98%A6%E8%82%89%E7%B2%A5%E7%9A%84%E7%BE%8E%E9%A3%9F%E5%9B%BE%E7%89%87&image_size=square'
      },
      {
        name: '鲜肉大包',
        price: 5,
        quantity: 3,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E9%B2%9C%E8%82%89%E5%A4%A7%E5%8C%85%E7%9A%84%E7%BE%8E%E9%A3%9F%E5%9B%BE%E7%89%87&image_size=square'
      }
    ]
  },
  {
    id: '2',
    shopName: '永辉超市',
    shopLogo: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E8%B6%85%E5%B8%82logo%E8%AE%BE%E8%AE%A1%E7%BB%BF%E8%89%B2%E7%8E%B0%E4%BB%A3%E9%A3%8E%E6%A0%BC&image_size=square',
    status: 'progress',
    statusText: '配送中',
    orderTime: '2026-04-23 09:15',
    totalPrice: 128.5,
    goods: [
      {
        name: '新鲜草莓',
        price: 35,
        quantity: 1,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E6%96%B0%E9%B2%9C%E8%8D%89%E8%8E%93%E6%B0%B4%E6%9E%9C%E5%9B%BE%E7%89%87&image_size=square'
      },
      {
        name: '蒙牛纯牛奶',
        price: 68,
        quantity: 1,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E7%89%9B%E5%A5%B6%E5%8C%85%E8%A3%85%E5%9B%BE%E7%89%87&image_size=square'
      },
      {
        name: '进口香蕉',
        price: 12,
        quantity: 2,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E9%A6%99%E8%95%89%E6%B0%B4%E6%9E%9C%E5%9B%BE%E7%89%87&image_size=square'
      }
    ]
  },
  {
    id: '3',
    shopName: '麦当劳',
    shopLogo: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E5%BF%AB%E9%A4%90%E9%A4%90%E5%8E%85logo%E8%AE%BE%E8%AE%A1%E7%BA%A2%E8%89%B2%E6%8E%A7%E7%8E%B0%E4%BB%A3%E9%A3%8E%E6%A0%BC&image_size=square',
    status: 'pending',
    statusText: '待支付',
    orderTime: '2026-04-23 11:30',
    totalPrice: 68.8,
    goods: [
      {
        name: '麦辣鸡腿堡套餐',
        price: 35,
        quantity: 1,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E9%B8%A1%E8%85%BF%E5%A0%A1%E7%9A%84%E7%BE%8E%E9%A3%9F%E5%9B%BE%E7%89%87&image_size=square'
      },
      {
        name: '薯条(大)',
        price: 12,
        quantity: 1,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E8%8A%82%E6%A0%8F%E7%9A%84%E7%BE%8E%E9%A3%9F%E5%9B%BE%E7%89%87&image_size=square'
      },
      {
        name: '可乐(中)',
        price: 10,
        quantity: 2,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=%E5%8F%AF%E4%B9%E9%A5%AE%E6%96%99%E5%9B%BE%E7%89%87&image_size=square'
      }
    ]
  }
];

export default {
  name: 'Order',
  data() {
    return {
      currentTab: 'all',
      orders: orderData
    };
  },
  computed: {
    filteredOrders() {
      if (this.currentTab === 'all') {
        return this.orders;
      }
      return this.orders.filter(order => order.status === this.currentTab);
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
        this.scroll = new BScroll(this.$refs.contentWrapper, {
          click: true,
          probeType: 3
        });
      }
    },
    switchTab(tab) {
      this.currentTab = tab;
      this.$nextTick(() => {
        if (this.scroll) {
          this.scroll.refresh();
        }
      });
    },
    navigateTo(path) {
      this.$router.push('/' + path);
    },
    goShopping() {
      this.$router.push('/home');
    }
  }
};
</script>

<style lang="stylus" rel="stylesheet/stylus">
@import "../../common/stylus/mixin.styl"

.order-page
  width: 100%
  height: 100vh
  background: #f5f5f5
  display: flex
  flex-direction: column

  .header
    background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
    padding: 16px
    text-align: center
    box-shadow: 0 2px 8px rgba(255, 107, 107, 0.2)

    .header-title
      font-size: 18px
      font-weight: 600
      color: #fff

  .order-tabs
    display: flex
    background: #fff
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04)

    .tab-item
      flex: 1
      text-align: center
      padding: 12px 0
      font-size: 13px
      color: #666
      cursor: pointer
      transition: all 0.2s
      position: relative

      &:hover
        color: #ff6b6b

      &.active
        color: #ff6b6b
        font-weight: 600

        &:after
          content: ''
          position: absolute
          bottom: 0
          left: 50%
          transform: translateX(-50%)
          width: 24px
          height: 2px
          background: linear-gradient(90deg, #ff6b6b, #ff8e8e)
          border-radius: 1px

  .content
    flex: 1
    overflow: hidden
    padding: 12px
    padding-bottom: 60px

    .order-item
      background: #fff
      border-radius: 12px
      margin-bottom: 12px
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04)
      overflow: hidden
      cursor: pointer
      transition: all 0.2s

      &:hover
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08)
        transform: translateY(-1px)

      .order-header
        display: flex
        justify-content: space-between
        align-items: center
        padding: 12px 16px
        border-bottom: 1px solid #f5f5f5

        .shop-info
          display: flex
          align-items: center

          .shop-logo
            width: 32px
            height: 32px
            border-radius: 6px
            margin-right: 8px
            object-fit: cover

          .shop-name
            font-size: 14px
            font-weight: 600
            color: #333

        .order-status
          font-size: 12px
          padding: 4px 8px
          border-radius: 4px

          &.status-pending
            color: #ff9800
            background: #fff3e0

          &.status-progress
            color: #2196f3
            background: #e3f2fd

          &.status-completed
            color: #4caf50
            background: #e8f5e9

      .order-goods
        padding: 12px 16px
        background: #fafafa

        .goods-item
          display: flex
          align-items: center
          margin-bottom: 8px

          &:last-child
            margin-bottom: 0

          .goods-img
            width: 48px
            height: 48px
            border-radius: 8px
            object-fit: cover
            margin-right: 12px

          .goods-info
            flex: 1

            .goods-name
              font-size: 13px
              color: #333
              margin-bottom: 4px
              overflow: hidden
              text-overflow: ellipsis
              white-space: nowrap

            .goods-price
              font-size: 12px
              color: #999

        .more-goods
          font-size: 12px
          color: #999
          margin-top: 8px
          text-align: right

      .order-footer
        display: flex
        justify-content: space-between
        align-items: center
        padding: 12px 16px

        .order-time
          .time-text
            font-size: 11px
            color: #999

        .order-actions
          display: flex
          align-items: center

          .total-price
            font-size: 12px
            color: #666
            margin-right: 12px

            .price
              font-size: 15px
              font-weight: 600
              color: #ff6b6b

          .btn
            padding: 6px 16px
            font-size: 12px
            border: none
            border-radius: 16px
            cursor: pointer
            margin-left: 8px
            transition: all 0.2s

            &:hover
              transform: scale(1.02)

            &.btn-cancel
              background: #f5f5f5
              color: #666

            &.btn-pay
              background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
              color: #fff

            &.btn-track
              background: linear-gradient(135deg, #2196f3, #64b5f6)
              color: #fff

            &.btn-again
              background: #f5f5f5
              color: #666

            &.btn-comment
              background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
              color: #fff

    .empty-state
      display: flex
      flex-direction: column
      align-items: center
      justify-content: center
      padding: 80px 0

      .empty-icon
        font-size: 64px
        margin-bottom: 16px

      .empty-text
        font-size: 14px
        color: #999
        margin-bottom: 20px

      .btn-go-shopping
        padding: 10px 32px
        font-size: 14px
        color: #fff
        background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
        border: none
        border-radius: 20px
        cursor: pointer
        transition: all 0.2s

        &:hover
          transform: scale(1.02)
          box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3)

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

      .nav-icon
        font-size: 20px
        margin-bottom: 2px
        transition: transform 0.2s

      .nav-text
        font-size: 10px
        color: #999
        transition: color 0.2s

      &.active
        .nav-icon
          transform: scale(1.1)

        .nav-text
          color: #ff6b6b
          font-weight: 500

      &:hover
        .nav-icon
          transform: scale(1.05)

        .nav-text
          color: #ff6b6b
</style>
