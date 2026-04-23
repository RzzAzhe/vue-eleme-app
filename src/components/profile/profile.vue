<template>
  <div class="profile-page">
    <div class="header">
      <div class="user-info">
        <div class="avatar">
          <span class="avatar-icon">👤</span>
        </div>
        <div class="info-content">
          <div class="user-name">用户昵称</div>
          <div class="user-desc">点击登录查看更多</div>
        </div>
        <span class="arrow-icon">›</span>
      </div>
      <div class="quick-actions">
        <div class="action-item">
          <span class="action-icon">💰</span>
          <span class="action-text">余额</span>
        </div>
        <div class="action-item">
          <span class="action-icon">🎫</span>
          <span class="action-text">优惠券</span>
        </div>
        <div class="action-item">
          <span class="action-icon">⭐</span>
          <span class="action-text">积分</span>
        </div>
      </div>
    </div>

    <div class="order-section">
      <div class="section-header">
        <span class="section-title">我的订单</span>
        <span class="section-more" @click="navigateTo('order')">全部订单 ›</span>
      </div>
      <div class="order-actions">
        <div class="order-action-item" @click="navigateToOrder('pending')">
          <span class="order-icon">💳</span>
          <span class="order-text">待付款</span>
          <span v-if="pendingCount > 0" class="order-badge">{{pendingCount}}</span>
        </div>
        <div class="order-action-item" @click="navigateToOrder('progress')">
          <span class="order-icon">🚚</span>
          <span class="order-text">待收货</span>
          <span v-if="progressCount > 0" class="order-badge">{{progressCount}}</span>
        </div>
        <div class="order-action-item" @click="navigateToOrder('completed')">
          <span class="order-icon">⭐</span>
          <span class="order-text">待评价</span>
        </div>
        <div class="order-action-item">
          <span class="order-icon">📞</span>
          <span class="order-text">售后</span>
        </div>
      </div>
    </div>

    <div class="content" ref="contentWrapper">
      <div class="menu-section">
        <div class="menu-item" @click="showFeature('collect')">
          <span class="menu-icon">❤️</span>
          <span class="menu-text">我的收藏</span>
          <span class="menu-arrow">›</span>
        </div>
        <div class="menu-item" @click="showFeature('address')">
          <span class="menu-icon">📍</span>
          <span class="menu-text">收货地址</span>
          <span class="menu-arrow">›</span>
        </div>
        <div class="menu-item" @click="showFeature('service')">
          <span class="menu-icon">💬</span>
          <span class="menu-text">在线客服</span>
          <span class="menu-arrow">›</span>
        </div>
        <div class="menu-item" @click="showFeature('help')">
          <span class="menu-icon">❓</span>
          <span class="menu-text">帮助中心</span>
          <span class="menu-arrow">›</span>
        </div>
      </div>

      <div class="menu-section">
        <div class="menu-item" @click="showFeature('settings')">
          <span class="menu-icon">⚙️</span>
          <span class="menu-text">设置</span>
          <span class="menu-arrow">›</span>
        </div>
        <div class="menu-item" @click="showFeature('feedback')">
          <span class="menu-icon">📝</span>
          <span class="menu-text">意见反馈</span>
          <span class="menu-arrow">›</span>
        </div>
        <div class="menu-item" @click="showFeature('about')">
          <span class="menu-icon">ℹ️</span>
          <span class="menu-text">关于我们</span>
          <span class="menu-arrow">›</span>
        </div>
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
      <div class="nav-item" @click="navigateTo('order')">
        <span class="nav-icon">📋</span>
        <span class="nav-text">订单</span>
      </div>
      <div class="nav-item active">
        <span class="nav-icon">👤</span>
        <span class="nav-text">我的</span>
      </div>
    </div>
  </div>
</template>

<script>
import BScroll from 'better-scroll';

export default {
  name: 'Profile',
  data() {
    return {
      pendingCount: 1,
      progressCount: 1
    };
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
    navigateTo(path) {
      this.$router.push('/' + path);
    },
    navigateToOrder(status) {
      this.$router.push('/order');
    },
    showFeature(feature) {
      console.log('功能开发中：' + feature);
    }
  }
};
</script>

<style lang="stylus" rel="stylesheet/stylus">
@import "../../common/stylus/mixin.styl"

.profile-page
  width: 100%
  height: 100vh
  background: #f5f5f5
  display: flex
  flex-direction: column

  .header
    background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
    padding: 20px 16px 16px
    box-shadow: 0 4px 12px rgba(255, 107, 107, 0.2)

    .user-info
      display: flex
      align-items: center
      margin-bottom: 16px

      .avatar
        width: 64px
        height: 64px
        border-radius: 50%
        background: rgba(255, 255, 255, 0.3)
        display: flex
        align-items: center
        justify-content: center
        margin-right: 12px
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1)

        .avatar-icon
          font-size: 32px

      .info-content
        flex: 1

        .user-name
          font-size: 18px
          font-weight: 600
          color: #fff
          margin-bottom: 4px

        .user-desc
          font-size: 12px
          color: rgba(255, 255, 255, 0.85)

      .arrow-icon
        font-size: 24px
        color: rgba(255, 255, 255, 0.7)

    .quick-actions
      display: flex
      justify-content: space-around
      background: rgba(255, 255, 255, 0.2)
      border-radius: 12px
      padding: 12px 0
      backdrop-filter: blur(10px)

      .action-item
        display: flex
        flex-direction: column
        align-items: center
        cursor: pointer
        transition: transform 0.2s

        &:hover
          transform: scale(1.05)

        .action-icon
          font-size: 24px
          margin-bottom: 4px

        .action-text
          font-size: 12px
          color: #fff
          font-weight: 500

  .order-section
    background: #fff
    margin: 12px
    border-radius: 12px
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04)
    padding: 16px

    .section-header
      display: flex
      justify-content: space-between
      align-items: center
      margin-bottom: 16px

      .section-title
        font-size: 15px
        font-weight: 600
        color: #333

      .section-more
        font-size: 12px
        color: #999
        cursor: pointer

    .order-actions
      display: flex
      justify-content: space-around

      .order-action-item
        display: flex
        flex-direction: column
        align-items: center
        cursor: pointer
        position: relative
        transition: transform 0.2s

        &:hover
          transform: scale(1.05)

        .order-icon
          font-size: 28px
          margin-bottom: 6px

        .order-text
          font-size: 12px
          color: #666

        .order-badge
          position: absolute
          top: -4px
          right: -8px
          min-width: 16px
          height: 16px
          background: #ff6b6b
          color: #fff
          font-size: 10px
          border-radius: 8px
          display: flex
          align-items: center
          justify-content: center
          padding: 0 4px

  .content
    flex: 1
    overflow: hidden
    padding-bottom: 60px

    .menu-section
      background: #fff
      margin: 0 12px 12px
      border-radius: 12px
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04)
      overflow: hidden

      .menu-item
        display: flex
        align-items: center
        padding: 14px 16px
        cursor: pointer
        transition: background 0.2s

        &:hover
          background: #fafafa

        & + .menu-item
          border-top: 1px solid #f0f0f0

        .menu-icon
          font-size: 20px
          margin-right: 12px

        .menu-text
          flex: 1
          font-size: 14px
          color: #333

        .menu-arrow
          font-size: 16px
          color: #ccc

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
