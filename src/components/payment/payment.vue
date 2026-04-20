<template>
  <div class="payment">
    <div class="payment-header">
      <div class="back-btn" @click="goBack">
        <i class="icon-arrow_lift"></i>
      </div>
      <span class="title">确认订单</span>
      <span class="placeholder"></span>
    </div>

    <div class="payment-content">
      <div class="section address-section">
        <div class="section-header">
          <i class="icon-location"></i>
          <span class="section-title">配送地址</span>
        </div>
        <div class="address-info">
          <div class="receiver">
            <span class="name">张三</span>
            <span class="phone">138****8888</span>
          </div>
          <div class="detail">北京市朝阳区建国路88号SOHO现代城A座1001室</div>
        </div>
        <i class="icon-keyboard_arrow_right arrow"></i>
      </div>

      <div class="section goods-section">
        <div class="section-header">
          <i class="icon-shopping_cart"></i>
          <span class="section-title">商品清单</span>
        </div>
        <div class="goods-list">
          <div class="goods-item" v-for="(food, index) in selectFoods" :key="index">
            <div class="goods-img">
              <img :src="food.icon" alt="">
            </div>
            <div class="goods-info">
              <div class="goods-name">{{food.name}}</div>
              <div class="goods-desc" v-if="food.description">{{food.description}}</div>
              <div class="goods-price">
                <span class="price">￥{{food.price}}</span>
                <span class="count">x{{food.count}}</span>
              </div>
            </div>
            <div class="goods-total">
              ￥{{(food.price * food.count).toFixed(1)}}
            </div>
          </div>
        </div>
      </div>

      <div class="section pay-section">
        <div class="section-header">
          <i class="icon-credit_card"></i>
          <span class="section-title">支付方式</span>
        </div>
        <div class="pay-methods">
          <div class="pay-method" :class="{'active': selectedPay === 'wechat'}" @click="selectPay('wechat')">
            <div class="pay-icon wechat">
              <i class="icon-wechat"></i>
            </div>
            <div class="pay-info">
              <span class="pay-name">微信支付</span>
              <span class="pay-desc">推荐使用</span>
            </div>
            <div class="pay-radio">
              <div class="radio-inner" v-if="selectedPay === 'wechat'"></div>
            </div>
          </div>

          <div class="pay-method" :class="{'active': selectedPay === 'alipay'}" @click="selectPay('alipay')">
            <div class="pay-icon alipay">
              <i class="icon-alipay"></i>
            </div>
            <div class="pay-info">
              <span class="pay-name">支付宝</span>
              <span class="pay-desc">快捷支付</span>
            </div>
            <div class="pay-radio">
              <div class="radio-inner" v-if="selectedPay === 'alipay'"></div>
            </div>
          </div>

          <div class="pay-method" :class="{'active': selectedPay === 'card'}" @click="selectPay('card')">
            <div class="pay-icon card">
              <i class="icon-card"></i>
            </div>
            <div class="pay-info">
              <span class="pay-name">银行卡支付</span>
              <span class="pay-desc">储蓄卡/信用卡</span>
            </div>
            <div class="pay-radio">
              <div class="radio-inner" v-if="selectedPay === 'card'"></div>
            </div>
          </div>

          <div class="pay-method" :class="{'active': selectedPay === 'balance'}" @click="selectPay('balance')">
            <div class="pay-icon balance">
              <i class="icon-wallet"></i>
            </div>
            <div class="pay-info">
              <span class="pay-name">余额支付</span>
              <span class="pay-desc">可用余额: ￥128.50</span>
            </div>
            <div class="pay-radio">
              <div class="radio-inner" v-if="selectedPay === 'balance'"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="section remark-section">
        <div class="section-header">
          <i class="icon-edit"></i>
          <span class="section-title">订单备注</span>
        </div>
        <div class="remark-input-wrapper">
          <textarea class="remark-input" v-model="remark" placeholder="请输入备注信息，如：少放辣、不要香菜等..."></textarea>
          <span class="char-count">{{remark.length}}/50</span>
        </div>
      </div>

      <div class="section coupon-section">
        <div class="section-header">
          <i class="icon-coupon"></i>
          <span class="section-title">优惠券</span>
        </div>
        <div class="coupon-info">
          <span class="coupon-text">有3张优惠券可用</span>
          <i class="icon-keyboard_arrow_right"></i>
        </div>
      </div>
    </div>

    <div class="payment-footer">
      <div class="price-info">
        <span class="price-label">合计:</span>
        <span class="price-value">￥{{totalPrice}}</span>
      </div>
      <div class="pay-btn" @click="confirmPay">
        确认支付
      </div>
    </div>

    <transition name="fade">
      <div class="pay-mask" v-show="paying" @click="closePayModal">
        <div class="pay-modal" @click.stop>
          <div class="modal-header">
            <span class="modal-title">支付确认</span>
            <span class="modal-close" @click="closePayModal">×</span>
          </div>
          <div class="modal-content">
            <div class="paying-icon">
              <div class="circle"></div>
              <div class="circle"></div>
              <div class="circle"></div>
            </div>
            <p class="paying-text">正在处理支付...</p>
            <p class="paying-amount">支付金额: ￥{{totalPrice}}</p>
          </div>
          <div class="modal-footer">
            <button class="cancel-btn" @click="closePayModal">取消</button>
            <button class="confirm-btn" @click="executePay">确认支付</button>
          </div>
        </div>
      </div>
    </transition>

    <transition name="fade">
      <div class="success-mask" v-show="paySuccess">
        <div class="success-content">
          <div class="success-icon">
            <i class="icon-check"></i>
          </div>
          <p class="success-text">支付成功！</p>
          <p class="success-desc">您的订单已提交成功，我们将尽快为您配送</p>
          <div class="success-actions">
            <button class="view-order-btn" @click="viewOrder">查看订单</button>
            <button class="back-home-btn" @click="backHome">返回首页</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
  export default {
    data() {
      return {
        selectFoods: [],
        selectedPay: 'wechat',
        remark: '',
        paying: false,
        paySuccess: false,
        deliveryPrice: 0,
        minPrice: 0
      };
    },
    computed: {
      totalPrice() {
        let total = 0;
        this.selectFoods.forEach((food) => {
          total += food.price * food.count;
        });
        return total.toFixed(1);
      }
    },
    created() {
      if (this.$route.params) {
        this.selectFoods = this.$route.params.selectFoods || [];
        this.deliveryPrice = this.$route.params.deliveryPrice || 0;
        this.minPrice = this.$route.params.minPrice || 0;
      }
    },
    methods: {
      goBack() {
        this.$router.go(-1);
      },
      selectPay(method) {
        this.selectedPay = method;
      },
      confirmPay() {
        if (this.selectFoods.length === 0) {
          window.alert('请选择商品');
          return;
        }
        this.paying = true;
      },
      closePayModal() {
        this.paying = false;
      },
      executePay() {
        setTimeout(() => {
          this.paying = false;
          this.paySuccess = true;
          this.selectFoods.forEach((food) => {
            food.count = 0;
          });
        }, 1500);
      },
      viewOrder() {
        window.alert('订单功能开发中...');
      },
      backHome() {
        this.paySuccess = false;
        this.$router.push('/');
      }
    }
  };
</script>

<style lang="stylus" rel="stylesheet/stylus">
  @import "../../common/stylus/mixin.styl"

  .payment
    position: fixed
    top: 0
    left: 0
    width: 100%
    height: 100%
    background: #f5f5f5
    display: flex
    flex-direction: column

    .payment-header
      display: flex
      align-items: center
      justify-content: space-between
      height: 44px
      background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
      color: #fff
      padding: 0 12px
      box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3)

      .back-btn
        width: 32px
        height: 32px
        display: flex
        align-items: center
        justify-content: center
        border-radius: 50%
        background: rgba(255, 255, 255, 0.2)
        cursor: pointer
        transition: background 0.2s

        &:hover
          background: rgba(255, 255, 255, 0.3)

      .title
        font-size: 17px
        font-weight: 600

      .placeholder
        width: 32px

    .payment-content
      flex: 1
      overflow-y: auto
      padding-bottom: 70px

      .section
        background: #fff
        margin-bottom: 10px
        border-radius: 12px
        margin: 10px
        overflow: hidden
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04)

        .section-header
          display: flex
          align-items: center
          padding: 14px 16px
          border-bottom: 1px solid #f0f0f0

          i
            font-size: 16px
            margin-right: 8px
            color: #ff6b6b

          .section-title
            font-size: 15px
            font-weight: 600
            color: #333

    .address-section
      .address-info
        padding: 14px 16px
        position: relative

        .receiver
          margin-bottom: 8px

          .name
            font-size: 15px
            font-weight: 600
            color: #333
            margin-right: 12px

          .phone
            font-size: 14px
            color: #666

        .detail
          font-size: 13px
          color: #666
          line-height: 1.5

      .arrow
        position: absolute
        right: 16px
        top: 50%
        transform: translateY(-50%)
        color: #ccc
        font-size: 16px

    .goods-section
      .goods-list
        padding: 0 16px

        .goods-item
          display: flex
          align-items: center
          padding: 14px 0
          border-bottom: 1px solid #f5f5f5

          &:last-child
            border-bottom: none

          .goods-img
            width: 60px
            height: 60px
            border-radius: 8px
            overflow: hidden
            margin-right: 12px
            flex-shrink: 0

            img
              width: 100%
              height: 100%
              object-fit: cover

          .goods-info
            flex: 1
            min-width: 0

            .goods-name
              font-size: 14px
              font-weight: 500
              color: #333
              margin-bottom: 4px
              overflow: hidden
              text-overflow: ellipsis
              white-space: nowrap

            .goods-desc
              font-size: 12px
              color: #999
              margin-bottom: 6px
              overflow: hidden
              text-overflow: ellipsis
              white-space: nowrap

            .goods-price
              .price
                font-size: 14px
                font-weight: 600
                color: #ff6b6b

              .count
                font-size: 12px
                color: #999
                margin-left: 4px

          .goods-total
            font-size: 15px
            font-weight: 600
            color: #333
            margin-left: 12px

    .pay-section
      .pay-methods
        padding: 0 16px

        .pay-method
          display: flex
          align-items: center
          padding: 14px 0
          border-bottom: 1px solid #f5f5f5
          cursor: pointer
          transition: background 0.2s

          &:last-child
            border-bottom: none

          &:hover
            background: #fafafa

          &.active
            background: linear-gradient(90deg, rgba(255, 107, 107, 0.05), transparent)

          .pay-icon
            width: 36px
            height: 36px
            border-radius: 8px
            display: flex
            align-items: center
            justify-content: center
            margin-right: 12px
            flex-shrink: 0

            i
              font-size: 20px
              color: #fff

            &.wechat
              background: linear-gradient(135deg, #07c160, #09ad53)

            &.alipay
              background: linear-gradient(135deg, #1677ff, #4096ff)

            &.card
              background: linear-gradient(135deg, #722ed1, #9254de)

            &.balance
              background: linear-gradient(135deg, #fa8c16, #ffc53d)

          .pay-info
            flex: 1

            .pay-name
              display: block
              font-size: 14px
              font-weight: 500
              color: #333
              margin-bottom: 2px

            .pay-desc
              font-size: 12px
              color: #999

          .pay-radio
            width: 20px
            height: 20px
            border-radius: 50%
            border: 2px solid #d9d9d9
            display: flex
            align-items: center
            justify-content: center
            flex-shrink: 0

            .radio-inner
              width: 10px
              height: 10px
              border-radius: 50%
              background: linear-gradient(135deg, #ff6b6b, #ff8e8e)

          &.active
            .pay-radio
              border-color: #ff6b6b

    .remark-section
      .remark-input-wrapper
        padding: 14px 16px
        position: relative

        .remark-input
          width: 100%
          min-height: 70px
          padding: 12px
          border: 1px solid #e8e8e8
          border-radius: 8px
          font-size: 13px
          color: #333
          resize: none
          outline: none
          transition: border-color 0.2s
          background: #fafafa

          &:focus
            border-color: #ff6b6b
            background: #fff

          &::placeholder
            color: #bbb

        .char-count
          position: absolute
          right: 24px
          bottom: 18px
          font-size: 11px
          color: #bbb

    .coupon-section
      .coupon-info
        display: flex
        align-items: center
        justify-content: space-between
        padding: 14px 16px
        cursor: pointer

        .coupon-text
          font-size: 14px
          color: #ff6b6b

        i
          font-size: 14px
          color: #ccc

    .payment-footer
      position: fixed
      bottom: 0
      left: 0
      right: 0
      display: flex
      align-items: center
      justify-content: space-between
      height: 60px
      background: #fff
      padding: 0 16px
      box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.08)
      z-index: 100

      .price-info
        display: flex
        align-items: baseline

        .price-label
          font-size: 14px
          color: #666
          margin-right: 6px

        .price-value
          font-size: 22px
          font-weight: 700
          color: #ff6b6b

      .pay-btn
        min-width: 120px
        height: 44px
        line-height: 44px
        text-align: center
        background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
        color: #fff
        font-size: 15px
        font-weight: 600
        border-radius: 22px
        cursor: pointer
        box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3)
        transition: transform 0.2s, box-shadow 0.2s

        &:hover
          transform: translateY(-1px)
          box-shadow: 0 6px 16px rgba(255, 107, 107, 0.4)

        &:active
          transform: translateY(0)

  .pay-mask
    position: fixed
    top: 0
    left: 0
    right: 0
    bottom: 0
    background: rgba(0, 0, 0, 0.5)
    display: flex
    align-items: center
    justify-content: center
    z-index: 200
    backdrop-filter: blur(2px)

    &.fade-enter-active, &.fade-leave-active
      transition: all 0.3s

    &.fade-enter, &.fade-leave-active
      opacity: 0

    .pay-modal
      width: 300px
      background: #fff
      border-radius: 16px
      overflow: hidden
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2)

      .modal-header
        display: flex
        align-items: center
        justify-content: space-between
        padding: 16px 20px
        border-bottom: 1px solid #f0f0f0

        .modal-title
          font-size: 16px
          font-weight: 600
          color: #333

        .modal-close
          font-size: 24px
          color: #999
          cursor: pointer
          line-height: 1

          &:hover
            color: #666

      .modal-content
        padding: 30px 20px

        .paying-icon
          display: flex
          justify-content: center
          margin-bottom: 20px

          .circle
            width: 12px
            height: 12px
            border-radius: 50%
            background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
            margin: 0 6px
            animation: bounce 1.4s infinite ease-in-out

            &:nth-child(1)
              animation-delay: -0.32s

            &:nth-child(2)
              animation-delay: -0.16s

        @keyframes bounce
          0%, 80%, 100%
            transform: scale(0)
          40%
            transform: scale(1)

        .paying-text
          text-align: center
          font-size: 14px
          color: #666
          margin-bottom: 8px

        .paying-amount
          text-align: center
          font-size: 18px
          font-weight: 600
          color: #ff6b6b

      .modal-footer
        display: flex
        border-top: 1px solid #f0f0f0

        button
          flex: 1
          height: 48px
          border: none
          font-size: 15px
          cursor: pointer
          transition: background 0.2s

        .cancel-btn
          background: #fafafa
          color: #666
          border-right: 1px solid #f0f0f0

          &:hover
            background: #f5f5f5

        .confirm-btn
          background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
          color: #fff

          &:hover
            background: linear-gradient(135deg, #ff5252, #ff7777)

  .success-mask
    position: fixed
    top: 0
    left: 0
    right: 0
    bottom: 0
    background: rgba(0, 0, 0, 0.5)
    display: flex
    align-items: center
    justify-content: center
    z-index: 200
    backdrop-filter: blur(2px)

    &.fade-enter-active, &.fade-leave-active
      transition: all 0.3s

    &.fade-enter, &.fade-leave-active
      opacity: 0

    .success-content
      width: 280px
      background: #fff
      border-radius: 16px
      padding: 30px 20px
      text-align: center
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2)

      .success-icon
        width: 64px
        height: 64px
        border-radius: 50%
        background: linear-gradient(135deg, #52c41a, #73d13d)
        display: flex
        align-items: center
        justify-content: center
        margin: 0 auto 16px
        animation: scaleIn 0.3s ease-out

        @keyframes scaleIn
          0%
            transform: scale(0)
          50%
            transform: scale(1.1)
          100%
            transform: scale(1)

        i
          font-size: 32px
          color: #fff

      .success-text
        font-size: 18px
        font-weight: 600
        color: #333
        margin-bottom: 8px

      .success-desc
        font-size: 13px
        color: #999
        margin-bottom: 24px
        line-height: 1.5

      .success-actions
        display: flex
        gap: 12px

        button
          flex: 1
          height: 40px
          border: none
          border-radius: 20px
          font-size: 14px
          cursor: pointer
          transition: all 0.2s

        .view-order-btn
          background: #f5f5f5
          color: #666

          &:hover
            background: #e8e8e8

        .back-home-btn
          background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
          color: #fff

          &:hover
            background: linear-gradient(135deg, #ff5252, #ff7777)
</style>
