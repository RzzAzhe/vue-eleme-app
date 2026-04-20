<template>
  <div class="header">
    <div class="content-wrapper">
      <div class="avatar">
        <img width="64" height="64" :src="seller.avatar">
      </div>
      <div class="content">
        <div class="title">
          <span class="brand"></span>
          <span class="name">{{seller.name}}</span>
        </div>
        <div class="description">
          {{seller.description}}/{{seller.deliveryTime}}分钟送达
        </div>
        <div v-if="seller.supports" class="support">
          <span class="icon" :class="classMap[seller.supports[0].type]"></span>
          <span class="text">{{seller.supports[0].description}}</span>
        </div>
      </div>
      <div v-if="seller.supports" class="support-count" @click="showDetail">
        <span class="count">{{seller.supports.length}}个</span>
        <i class="icon-keyboard_arrow_right"></i>
      </div>
    </div>
    <div class="bulletin-wrapper" @click="showDetail">
      <span class="bulletin-title"></span><span class="bulletin-text">{{seller.bulletin}}</span>
      <i class="icon-keyboard_arrow_right"></i>
    </div>
    <div class="background">
      <img :src="seller.avatar" width="100%" height="100%">
    </div>
    <transition name="fade">
      <div v-show="detailShow" class="detail">
        <div class="detail-wrapper clearfix">
          <div class="detail-main">
            <h1 class="name">{{seller.name}}</h1>
            <div class="star-wrapper">
              <star :size="48" :score="seller.score"></star>
            </div>
            <div class="title">
              <div class="line"></div>
              <div class="text">优惠信息</div>
              <div class="line"></div>
            </div>
            <ul v-if="seller.supports" class="supports">
              <li class="support-item" v-for="(item,index) in seller.supports">
                <span class="icon" :class="classMap[seller.supports[index].type]"></span>
                <span class="text">{{seller.supports[index].description}}</span>
              </li>
            </ul>
            <div class="title">
              <div class="line"></div>
              <div class="text">商家公告</div>
              <div class="line"></div>
            </div>
            <div class="bulletin">
              <p class="content">{{seller.bulletin}}</p>
            </div>
          </div>
        </div>
        <div class="detail-close" @click="hideDetail">
          <i class="icon-close"></i>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
  import star from 'components/star/star';

  export default {
    props: {
      seller: {
        type: Object
      }
    },
    data() {
      return {
        detailShow: false
      };
    },
    methods: {
      showDetail() {
        this.detailShow = true;
      },
      hideDetail() {
        this.detailShow = false;
      }
    },
    created() {
      this.classMap = ['decrease', 'discount', 'special', 'invoice', 'guarantee'];
    },
    components: {
      star
    }
  };
</script>

<style lang="stylus" rel="stylesheet/stylus">
  @import "../../common/stylus/mixin";

  .header
    position: relative
    overflow: hidden
    color: #fff
    background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
    box-shadow: 0 4px 12px rgba(255, 107, 107, 0.2)
    .content-wrapper
      position: relative
      padding: 24px 16px 18px 24px
      font-size: 0
      .avatar
        display: inline-block
        vertical-align: top
        img
          border-radius: 8px
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15)
      .content
        display: inline-block
        margin-left: 16px
        .title
          margin: 2px 0 8px 0
          .brand
            display: inline-block
            vertical-align: top
            width: 30px
            height: 18px
            bg-image('brand')
            background-size: 30px 18px
            background-repeat: no-repeat
          .name
            margin-left: 6px
            font-size: 16px
            line-height: 18px
            font-weight: bold

        .description
          margin-bottom: 10px
          line-height: 12px
          font-size: 12px
          opacity: 0.9
        .support
          .icon
            display: inline-block
            vertical-align: top
            width: 12px
            height: 12px
            margin-right: 4px
            background-size: 12px 12px
            background-repeat: no-repeat
            &.decrease
              bg-image('decrease_1')
            &.discount
              bg-image('discount_1')
            &.guarantee
              bg-image('guarantee_1')
            &.invoice
              bg-image('invoice_1')
            &.special
              bg-image('special_1')
          .text
            line-height: 12px
            font-size: 10px
            opacity: 0.9

      .support-count
        position: absolute
        right: 12px
        bottom: 14px
        padding: 0 12px
        height: 28px
        line-height: 28px
        border-radius: 14px
        background: rgba(255, 255, 255, 0.25)
        text-align: center
        backdrop-filter: blur(10px)
        cursor: pointer
        transition: background 0.2s, transform 0.2s
        &:hover
          background: rgba(255, 255, 255, 0.35)
          transform: scale(1.02)
        .count
          vertical-align: top
          font-size: 11px
          font-weight: 500
        .icon-keyboard_arrow_right
          margin-left: 2px
          line-height: 28px
          font-size: 12px

    .bulletin-wrapper
      position: relative
      height: 32px
      line-height: 32px
      padding: 0 28px 0 16px
      white-space: nowrap
      overflow: hidden
      text-overflow: ellipsis
      background: rgba(255, 255, 255, 0.1)
      backdrop-filter: blur(10px)
      cursor: pointer
      transition: background 0.2s
      &:hover
        background: rgba(255, 255, 255, 0.15)
      .bulletin-title
        display: inline-block
        vertical-align: top
        margin-top: 10px
        width: 22px
        height: 12px
        bg-image('bulletin')
        background-size: 22px 12px
        background-repeat: no-repeat
      .bulletin-text
        vertical-align: top
        margin: 0 6px
        font-size: 11px
        opacity: 0.95
      .icon-keyboard_arrow_right
        position: absolute
        font-size: 12px
        right: 12px
        top: 10px

    .background
      position: absolute
      top: 0
      left: 0
      width: 100%
      height: 100%
      z-index: -1
      filter: blur(20px)
      opacity: 0.3
    .detail
      position: fixed
      z-index: 100
      top: 0
      left: 0
      width: 100%
      height: 100%
      overflow: auto
      backdrop-filter: blur(10px)
      opacity: 1
      background: rgba(7, 17, 27, 0.85)
      &.fade-enter-active, &.fade-leave-active
        transition: all 0.3s ease
      &.fade-enter, &.fade-leave-active
        opacity: 0
        background: rgba(7, 17, 27, 0)
      .detail-wrapper
        width: 100%
        min-height: 100%
        .detail-main
          margin-top: 64px
          padding-bottom: 80px
          padding-left: 20px
          padding-right: 20px
          .name
            line-height: 20px
            text-align: center
            font-size: 18px
            font-weight: 700
          .star-wrapper
            margin-top: 16px
            padding: 4px 0
            text-align: center
          .title
            display: flex
            width: 90%
            margin: 32px auto 20px auto
            .line
              flex: 1
              position: relative
              top: -6px
              border-bottom: 1px solid rgba(255, 255, 255, 0.15)
            .text
              padding: 0 16px
              font-weight: 600
              font-size: 14px

          .supports
            width: 90%
            margin: 0 auto
            background: rgba(255, 255, 255, 0.05)
            border-radius: 12px
            padding: 8px 0
            .support-item
              padding: 12px 16px
              margin-bottom: 0
              font-size: 0
              border-bottom: 1px solid rgba(255, 255, 255, 0.05)
              &:last-child
                margin-bottom: 0
                border-bottom: none
              .icon
                display: inline-block
                width: 16px
                height: 16px
                vertical-align: top
                margin-right: 10px
                background-size: 16px 16px
                background-repeat: no-repeat
                &.decrease
                  bg-image('decrease_2')
                &.discount
                  bg-image('discount_2')
                &.guarantee
                  bg-image('guarantee_2')
                &.invoice
                  bg-image('invoice_2')
                &.special
                  bg-image('special_2')
              .text
                line-height: 16px
                font-size: 13px
                opacity: 0.9
          .bulletin
            width: 90%
            margin: 0 auto
            background: rgba(255, 255, 255, 0.05)
            border-radius: 12px
            padding: 16px
            .content
              padding: 0
              line-height: 1.8
              font-size: 13px
              opacity: 0.9
      .detail-close
        position: relative
        width: 40px
        height: 40px
        margin: -40px auto 0 auto
        clear: both
        font-size: 36px
        display: flex
        align-items: center
        justify-content: center
        background: rgba(255, 255, 255, 0.1)
        border-radius: 50%
        cursor: pointer
        transition: background 0.2s, transform 0.2s
        &:hover
          background: rgba(255, 255, 255, 0.2)
          transform: rotate(90deg)
</style>