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
      <div class="section address-section" @click="openAddressModal">
        <div class="section-header">
          <i class="icon-location"></i>
          <span class="section-title">配送地址</span>
        </div>
        <div class="address-info" v-if="selectedAddress">
          <div class="receiver">
            <span class="name">{{selectedAddress.name}}</span>
            <span class="phone">{{selectedAddress.phone}}</span>
          </div>
          <div class="detail">{{selectedAddress.detail}}</div>
        </div>
        <div class="address-info" v-else>
          <div class="no-address">
            <span class="placeholder-text">请选择配送地址</span>
          </div>
        </div>
        <div class="add-address-btn" @click.stop="openAddAddress">
          <i class="icon-add"></i>
          <span>添加地址</span>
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

      <div class="section coupon-section">
        <div class="section-header" @click="openCouponModal">
          <i class="icon-local_offer"></i>
          <span class="section-title">优惠券</span>
          <span class="coupon-info" v-if="selectedCoupon">
            <span class="coupon-name">{{selectedCoupon.description}}</span>
            <span class="coupon-discount">-￥{{selectedCoupon.discount}}</span>
          </span>
          <span class="coupon-info" v-else-if="availableCoupons.length > 0">
            <span class="coupon-available">{{availableCoupons.length}}张可用</span>
          </span>
          <span class="coupon-info" v-else>
            <span class="coupon-none">暂无可用</span>
          </span>
          <i class="icon-keyboard_arrow_right arrow"></i>
        </div>
      </div>

      <div class="section summary-section">
        <div class="section-header">
          <i class="icon-credit_card"></i>
          <span class="section-title">订单金额</span>
        </div>
        <div class="summary-list">
          <div class="summary-item">
            <span class="label">商品金额</span>
            <span class="value">￥{{goodsTotal}}</span>
          </div>
          <div class="summary-item">
            <span class="label">配送费</span>
            <span class="value">￥{{deliveryPrice}}</span>
          </div>
          <div class="summary-item discount-item" v-if="discountAmount > 0">
            <span class="label">优惠</span>
            <span class="value discount">-￥{{discountAmount}}</span>
          </div>
          <div class="summary-item total">
            <span class="label">合计</span>
            <span class="value">￥{{totalPrice}}</span>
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

    <transition name="slide-up">
      <div class="coupon-mask" v-show="showCouponModal" @click="showCouponModal = false">
        <div class="coupon-modal" @click.stop>
          <div class="modal-header">
            <span class="modal-title">选择优惠券</span>
            <span class="modal-close" @click="showCouponModal = false">×</span>
          </div>
          <div class="modal-content">
            <div class="coupon-list">
              <div class="coupon-item" 
                   v-for="(coupon, index) in availableCoupons" 
                   :key="index"
                   :class="{'active': selectedCouponIndex === index, 'disabled': !coupon.available}"
                   @click="selectCoupon(index, coupon)">
                <div class="coupon-left">
                  <div class="coupon-amount">
                    <span class="symbol">￥</span>
                    <span class="value">{{coupon.discount}}</span>
                  </div>
                  <div class="coupon-condition" v-if="coupon.condition">
                    {{coupon.condition}}
                  </div>
                </div>
                <div class="coupon-middle">
                  <div class="coupon-name">{{coupon.description}}</div>
                  <div class="coupon-tip" v-if="!coupon.available">
                    {{coupon.tip}}
                  </div>
                </div>
                <div class="coupon-right">
                  <div class="coupon-radio" v-if="coupon.available">
                    <div class="radio-inner" v-if="selectedCouponIndex === index"></div>
                  </div>
                  <div class="coupon-status" v-else>
                    不可用
                  </div>
                </div>
              </div>
              <div class="no-coupon-tip" v-if="availableCoupons.length === 0">
                <i class="icon-local_offer"></i>
                <p>暂无可用优惠券</p>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="not-use-btn" @click="notUseCoupon">不使用优惠券</button>
            <button class="confirm-btn" @click="confirmSelectCoupon">确认使用</button>
          </div>
        </div>
      </div>
    </transition>

    <transition name="slide-up">
      <div class="address-mask" v-show="showAddressModal" @click="showAddressModal = false">
        <div class="address-modal" @click.stop>
          <div class="modal-header">
            <span class="modal-title">选择配送地址</span>
            <span class="modal-close" @click="showAddressModal = false">×</span>
          </div>
          <div class="modal-content">
            <div class="address-list">
              <div class="address-item" 
                   v-for="(address, index) in addressList" 
                   :key="index"
                   :class="{'active': tempSelectedIndex === index}"
                   @click="selectAddress(index)">
                <div class="address-radio">
                  <div class="radio-inner" v-if="tempSelectedIndex === index"></div>
                </div>
                <div class="address-info">
                  <div class="receiver">
                    <span class="name">{{address.name}}</span>
                    <span class="phone">{{address.phone}}</span>
                    <span class="tag" v-if="address.tag">{{address.tag}}</span>
                  </div>
                  <div class="detail">{{address.detail}}</div>
                </div>
                <div class="address-actions">
                  <span class="edit-btn" @click.stop="editAddress(index)">编辑</span>
                  <span class="delete-btn" @click.stop="deleteAddress(index)">删除</span>
                </div>
              </div>
              <div class="no-address-tip" v-if="addressList.length === 0">
                <i class="icon-location"></i>
                <p>暂无配送地址</p>
                <p class="sub-tip">点击下方按钮添加新地址</p>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="add-new-btn" @click="openAddAddress">
              <i class="icon-add"></i>
              添加新地址
            </button>
            <button class="confirm-btn" @click="confirmSelectAddress">确认选择</button>
          </div>
        </div>
      </div>
    </transition>

    <transition name="slide-up">
      <div class="add-address-mask" v-show="showAddAddressModal" @click="closeAddAddress">
        <div class="add-address-modal" @click.stop>
          <div class="modal-header">
            <span class="back-btn" @click="closeAddAddress">
              <i class="icon-arrow_lift"></i>
            </span>
            <span class="modal-title">{{isEditMode ? '编辑地址' : '新增地址'}}</span>
            <span class="placeholder"></span>
          </div>
          <div class="modal-content">
            <div class="form-item">
              <label class="form-label">收货人</label>
              <input type="text" class="form-input" v-model="newAddress.name" placeholder="请输入收货人姓名">
            </div>
            <div class="form-item">
              <label class="form-label">手机号码</label>
              <input type="tel" class="form-input" v-model="newAddress.phone" placeholder="请输入手机号码">
            </div>
            <div class="form-item">
              <label class="form-label">所在地区</label>
              <input type="text" class="form-input" v-model="newAddress.region" placeholder="请输入省市区">
            </div>
            <div class="form-item">
              <label class="form-label">详细地址</label>
              <textarea class="form-textarea" v-model="newAddress.detail" placeholder="请输入详细地址，如小区名称、门牌号等"></textarea>
            </div>
            <div class="form-item">
              <label class="form-label">标签</label>
              <div class="tag-list">
                <span class="tag-item" 
                      :class="{'active': newAddress.tag === '家'}"
                      @click="selectTag('家')">家</span>
                <span class="tag-item" 
                      :class="{'active': newAddress.tag === '公司'}"
                      @click="selectTag('公司')">公司</span>
                <span class="tag-item" 
                      :class="{'active': newAddress.tag === '学校'}"
                      @click="selectTag('学校')">学校</span>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="cancel-btn" @click="closeAddAddress">取消</button>
            <button class="save-btn" @click="saveAddress">保存</button>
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
        minPrice: 0,
        seller: {},
        showAddressModal: false,
        showAddAddressModal: false,
        showCouponModal: false,
        isEditMode: false,
        editIndex: -1,
        addressList: [
          {
            name: '张三',
            phone: '138****8888',
            region: '北京市朝阳区',
            detail: '北京市朝阳区建国路88号SOHO现代城A座1001室',
            tag: '公司'
          },
          {
            name: '李四',
            phone: '139****9999',
            region: '北京市海淀区',
            detail: '北京市海淀区中关村大街1号海龙大厦15层',
            tag: '家'
          }
        ],
        selectedAddressIndex: 0,
        tempSelectedIndex: 0,
        newAddress: {
          name: '',
          phone: '',
          region: '',
          detail: '',
          tag: ''
        },
        coupons: [],
        selectedCouponIndex: -1,
        tempCouponIndex: -1,
        selectedCoupon: null
      };
    },
    computed: {
      goodsTotal() {
        let total = 0;
        this.selectFoods.forEach((food) => {
          total += food.price * food.count;
        });
        return total.toFixed(1);
      },
      discountAmount() {
        if (this.selectedCoupon && this.selectedCoupon.discount) {
          return this.selectedCoupon.discount;
        }
        return 0;
      },
      totalPrice() {
        let goodsTotal = parseFloat(this.goodsTotal);
        let total = goodsTotal + this.deliveryPrice - this.discountAmount;
        return Math.max(0, total).toFixed(1);
      },
      selectedAddress() {
        if (this.addressList.length > 0 && this.selectedAddressIndex >= 0) {
          return this.addressList[this.selectedAddressIndex];
        }
        return null;
      },
      availableCoupons() {
        return this.coupons.map((coupon, index) => {
          const isAvailable = this.checkCouponAvailable(coupon);
          return {
            ...coupon,
            available: isAvailable,
            tip: isAvailable ? '' : this.getCouponTip(coupon)
          };
        });
      }
    },
    created() {
      if (this.$route.params) {
        this.selectFoods = this.$route.params.selectFoods || [];
        this.deliveryPrice = this.$route.params.deliveryPrice || 0;
        this.minPrice = this.$route.params.minPrice || 0;
        this.seller = this.$route.params.seller || {};
        this.initCoupons();
      }
      this.loadAddressList();
    },
    methods: {
      initCoupons() {
        const supports = this.seller.supports || [];
        this.coupons = [];
        
        supports.forEach((support, index) => {
          const coupon = this.parseCoupon(support, index);
          if (coupon) {
            this.coupons.push(coupon);
          }
        });
      },
      parseCoupon(support, index) {
        const description = support.description;
        const type = support.type;
        
        if (type === 0 && description.includes('满') && description.includes('减')) {
          const match = description.match(/满(\d+)减(\d+)/);
          if (match) {
            return {
              id: index,
              type: type,
              description: description,
              condition: `满${match[1]}元可用`,
              minAmount: parseInt(match[1]),
              discount: parseInt(match[2]),
              payType: 'online'
            };
          }
        }
        
        if (type === 1 && description.includes('折')) {
          return {
            id: index,
            type: type,
            description: description,
            condition: '',
            discount: 0,
            payType: 'any'
          };
        }
        
        if (type === 2) {
          return {
            id: index,
            type: type,
            description: description,
            condition: '',
            discount: 0,
            payType: 'any'
          };
        }
        
        return null;
      },
      checkCouponAvailable(coupon) {
        const goodsTotal = parseFloat(this.goodsTotal);
        
        if (coupon.payType === 'online' && this.selectedPay === 'balance') {
          return false;
        }
        
        if (coupon.minAmount && goodsTotal < coupon.minAmount) {
          return false;
        }
        
        return true;
      },
      getCouponTip(coupon) {
        const goodsTotal = parseFloat(this.goodsTotal);
        
        if (coupon.payType === 'online' && this.selectedPay === 'balance') {
          return '仅限在线支付使用';
        }
        
        if (coupon.minAmount && goodsTotal < coupon.minAmount) {
          return `还差￥${(coupon.minAmount - goodsTotal).toFixed(1)}元可用`;
        }
        
        return '不可使用';
      },
      selectCoupon(index, coupon) {
        if (!coupon.available) {
          return;
        }
        this.tempCouponIndex = index;
      },
      notUseCoupon() {
        this.tempCouponIndex = -1;
      },
      confirmSelectCoupon() {
        this.selectedCouponIndex = this.tempCouponIndex;
        if (this.selectedCouponIndex >= 0 && this.availableCoupons[this.selectedCouponIndex]) {
          this.selectedCoupon = this.availableCoupons[this.selectedCouponIndex];
        } else {
          this.selectedCoupon = null;
          this.selectedCouponIndex = -1;
        }
        this.showCouponModal = false;
      },
      loadAddressList() {
        const savedAddresses = window.localStorage.getItem('addressList');
        if (savedAddresses) {
          this.addressList = JSON.parse(savedAddresses);
        }
        const savedIndex = window.localStorage.getItem('selectedAddressIndex');
        if (savedIndex !== null && this.addressList.length > parseInt(savedIndex)) {
          this.selectedAddressIndex = parseInt(savedIndex);
          this.tempSelectedIndex = parseInt(savedIndex);
        }
      },
      saveAddressList() {
        window.localStorage.setItem('addressList', JSON.stringify(this.addressList));
        window.localStorage.setItem('selectedAddressIndex', this.selectedAddressIndex.toString());
      },
      openAddressModal() {
        this.tempSelectedIndex = this.selectedAddressIndex;
        this.showAddressModal = true;
      },
      openCouponModal() {
        this.tempCouponIndex = this.selectedCouponIndex;
        this.showCouponModal = true;
      },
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
        if (!this.selectedAddress) {
          window.alert('请选择配送地址');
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
      },
      openAddAddress() {
        this.isEditMode = false;
        this.editIndex = -1;
        this.newAddress = {
          name: '',
          phone: '',
          region: '',
          detail: '',
          tag: ''
        };
        this.showAddressModal = false;
        this.showAddAddressModal = true;
      },
      editAddress(index) {
        this.isEditMode = true;
        this.editIndex = index;
        const address = this.addressList[index];
        this.newAddress = {
          name: address.name,
          phone: address.phone,
          region: address.region || '',
          detail: address.detail,
          tag: address.tag || ''
        };
        this.showAddressModal = false;
        this.showAddAddressModal = true;
      },
      deleteAddress(index) {
        if (window.confirm('确定要删除这个地址吗？')) {
          this.addressList.splice(index, 1);
          if (this.selectedAddressIndex >= this.addressList.length) {
            this.selectedAddressIndex = this.addressList.length - 1;
          }
          if (this.tempSelectedIndex >= this.addressList.length) {
            this.tempSelectedIndex = this.addressList.length - 1;
          }
          this.saveAddressList();
        }
      },
      closeAddAddress() {
        this.showAddAddressModal = false;
        this.newAddress = {
          name: '',
          phone: '',
          region: '',
          detail: '',
          tag: ''
        };
      },
      selectTag(tag) {
        this.newAddress.tag = this.newAddress.tag === tag ? '' : tag;
      },
      saveAddress() {
        if (!this.newAddress.name.trim()) {
          window.alert('请输入收货人姓名');
          return;
        }
        if (!this.newAddress.phone.trim()) {
          window.alert('请输入手机号码');
          return;
        }
        if (!this.newAddress.detail.trim()) {
          window.alert('请输入详细地址');
          return;
        }

        const addressData = {
          name: this.newAddress.name.trim(),
          phone: this.newAddress.phone.trim(),
          region: this.newAddress.region.trim(),
          detail: (this.newAddress.region ? this.newAddress.region + ' ' : '') + this.newAddress.detail.trim(),
          tag: this.newAddress.tag
        };

        if (this.isEditMode && this.editIndex >= 0) {
          this.addressList.splice(this.editIndex, 1, addressData);
        } else {
          this.addressList.push(addressData);
          if (this.addressList.length === 1) {
            this.selectedAddressIndex = 0;
            this.tempSelectedIndex = 0;
          }
        }

        this.saveAddressList();
        this.closeAddAddress();
        this.showAddressModal = true;
      },
      selectAddress(index) {
        this.tempSelectedIndex = index;
      },
      confirmSelectAddress() {
        if (this.addressList.length === 0) {
          window.alert('请先添加配送地址');
          return;
        }
        this.selectedAddressIndex = this.tempSelectedIndex;
        this.saveAddressList();
        this.showAddressModal = false;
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
      z-index: 100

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
      padding-bottom: 80px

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
      cursor: pointer
      position: relative

      .address-info
        padding: 14px 16px
        padding-right: 80px

        .no-address
          .placeholder-text
            font-size: 14px
            color: #999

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

          .tag
            display: inline-block
            padding: 2px 6px
            margin-left: 8px
            font-size: 11px
            color: #ff6b6b
            background: rgba(255, 107, 107, 0.1)
            border-radius: 4px

        .detail
          font-size: 13px
          color: #666
          line-height: 1.5

      .add-address-btn
        position: absolute
        right: 36px
        top: 50%
        transform: translateY(-50%)
        display: flex
        align-items: center
        padding: 6px 12px
        background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
        border-radius: 16px
        color: #fff
        font-size: 12px
        font-weight: 500
        cursor: pointer
        transition: transform 0.2s, box-shadow 0.2s
        box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3)

        &:hover
          transform: translateY(-50%) scale(1.05)
          box-shadow: 0 4px 12px rgba(255, 107, 107, 0.4)

        i
          margin-right: 4px
          font-size: 14px
          color: #fff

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

    .summary-section
      .summary-list
        padding: 10px 16px

        .summary-item
          display: flex
          justify-content: space-between
          align-items: center
          padding: 8px 0

          .label
            font-size: 14px
            color: #666

          .value
            font-size: 14px
            color: #333
            font-weight: 500

          &.total
            padding-top: 12px
            margin-top: 4px
            border-top: 1px dashed #f0f0f0

            .label
              font-size: 15px
              font-weight: 600
              color: #333

            .value
              font-size: 18px
              font-weight: 700
              color: #ff6b6b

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

  .address-mask
    position: fixed
    top: 0
    left: 0
    right: 0
    bottom: 0
    background: rgba(0, 0, 0, 0.5)
    display: flex
    align-items: flex-end
    justify-content: center
    z-index: 200
    backdrop-filter: blur(2px)

    &.fade-enter-active, &.fade-leave-active
      transition: opacity 0.3s

    &.fade-enter, &.fade-leave-active
      opacity: 0

    .address-modal
      width: 100%
      max-height: 70%
      background: #fff
      border-radius: 16px 16px 0 0
      overflow: hidden
      display: flex
      flex-direction: column

      .modal-header
        display: flex
        align-items: center
        justify-content: space-between
        padding: 16px 20px
        border-bottom: 1px solid #f0f0f0
        background: #fafafa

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
        flex: 1
        overflow-y: auto
        padding: 10px 0

        .address-list
          .address-item
            display: flex
            align-items: flex-start
            padding: 14px 16px
            border-bottom: 1px solid #f5f5f5
            cursor: pointer
            transition: background 0.2s

            &:hover
              background: #fafafa

            &.active
              background: linear-gradient(90deg, rgba(255, 107, 107, 0.05), transparent)

            .address-radio
              width: 18px
              height: 18px
              border-radius: 50%
              border: 2px solid #d9d9d9
              display: flex
              align-items: center
              justify-content: center
              flex-shrink: 0
              margin-top: 4px
              margin-right: 12px

              .radio-inner
                width: 8px
                height: 8px
                border-radius: 50%
                background: linear-gradient(135deg, #ff6b6b, #ff8e8e)

            &.active
              .address-radio
                border-color: #ff6b6b

            .address-info
              flex: 1
              min-width: 0

              .receiver
                margin-bottom: 6px

                .name
                  font-size: 14px
                  font-weight: 600
                  color: #333
                  margin-right: 10px

                .phone
                  font-size: 13px
                  color: #666

                .tag
                  display: inline-block
                  padding: 1px 5px
                  margin-left: 8px
                  font-size: 11px
                  color: #ff6b6b
                  background: rgba(255, 107, 107, 0.1)
                  border-radius: 3px

              .detail
                font-size: 12px
                color: #666
                line-height: 1.5
                word-break: break-all

            .address-actions
              display: flex
              flex-shrink: 0
              margin-left: 10px

              .edit-btn, .delete-btn
                font-size: 12px
                color: #666
                padding: 4px 8px
                cursor: pointer
                transition: color 0.2s

                &:hover
                  color: #ff6b6b

                &:first-child
                  border-right: 1px solid #e8e8e8

          .no-address-tip
            text-align: center
            padding: 40px 20px

            i
              font-size: 48px
              color: #ddd
              margin-bottom: 12px

            p
              font-size: 14px
              color: #999
              margin-bottom: 4px

              &.sub-tip
                font-size: 12px
                color: #bbb

      .modal-footer
        display: flex
        padding: 12px 16px
        border-top: 1px solid #f0f0f0
        background: #fff
        gap: 12px

        .add-new-btn
          flex: 1
          height: 44px
          border: 1px solid #ff6b6b
          border-radius: 22px
          font-size: 14px
          color: #ff6b6b
          background: #fff
          cursor: pointer
          display: flex
          align-items: center
          justify-content: center
          transition: all 0.2s

          i
            margin-right: 4px
            font-size: 16px

          &:hover
            background: rgba(255, 107, 107, 0.05)

        .confirm-btn
          flex: 1
          height: 44px
          border: none
          border-radius: 22px
          font-size: 14px
          font-weight: 500
          color: #fff
          background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
          cursor: pointer
          transition: all 0.2s

          &:hover
            background: linear-gradient(135deg, #ff5252, #ff7777)

  .add-address-mask
    position: fixed
    top: 0
    left: 0
    right: 0
    bottom: 0
    background: rgba(0, 0, 0, 0.5)
    display: flex
    align-items: flex-end
    justify-content: center
    z-index: 200
    backdrop-filter: blur(2px)

    &.fade-enter-active, &.fade-leave-active
      transition: opacity 0.3s

    &.fade-enter, &.fade-leave-active
      opacity: 0

    .add-address-modal
      width: 100%
      max-height: 90%
      background: #fff
      border-radius: 16px 16px 0 0
      overflow: hidden
      display: flex
      flex-direction: column

      .modal-header
        display: flex
        align-items: center
        justify-content: space-between
        padding: 12px 16px
        border-bottom: 1px solid #f0f0f0
        background: linear-gradient(135deg, #ff6b6b, #ff8e8e)

        .back-btn
          width: 32px
          height: 32px
          display: flex
          align-items: center
          justify-content: center
          border-radius: 50%
          background: rgba(255, 255, 255, 0.2)
          cursor: pointer

          &:hover
            background: rgba(255, 255, 255, 0.3)

          i
            color: #fff
            font-size: 14px

        .modal-title
          font-size: 16px
          font-weight: 600
          color: #fff

        .placeholder
          width: 32px

      .modal-content
        flex: 1
        overflow-y: auto
        padding: 10px 0

        .form-item
          padding: 14px 16px
          border-bottom: 1px solid #f5f5f5

          .form-label
            display: block
            font-size: 14px
            font-weight: 500
            color: #333
            margin-bottom: 8px

          .form-input
            width: 100%
            height: 40px
            padding: 0 12px
            border: 1px solid #e8e8e8
            border-radius: 8px
            font-size: 14px
            color: #333
            outline: none
            background: #fafafa
            transition: border-color 0.2s

            &:focus
              border-color: #ff6b6b
              background: #fff

            &::placeholder
              color: #bbb

          .form-textarea
            width: 100%
            min-height: 80px
            padding: 10px 12px
            border: 1px solid #e8e8e8
            border-radius: 8px
            font-size: 14px
            color: #333
            resize: none
            outline: none
            background: #fafafa
            transition: border-color 0.2s

            &:focus
              border-color: #ff6b6b
              background: #fff

            &::placeholder
              color: #bbb

          .tag-list
            display: flex
            gap: 10px

            .tag-item
              padding: 6px 20px
              border: 1px solid #e8e8e8
              border-radius: 16px
              font-size: 13px
              color: #666
              cursor: pointer
              transition: all 0.2s

              &:hover
                border-color: #ff6b6b
                color: #ff6b6b

              &.active
                border-color: #ff6b6b
                color: #fff
                background: linear-gradient(135deg, #ff6b6b, #ff8e8e)

      .modal-footer
        display: flex
        padding: 12px 16px
        border-top: 1px solid #f0f0f0
        background: #fff
        gap: 12px

        .cancel-btn
          flex: 1
          height: 44px
          border: 1px solid #d9d9d9
          border-radius: 22px
          font-size: 14px
          color: #666
          background: #fafafa
          cursor: pointer
          transition: all 0.2s

          &:hover
            background: #f5f5f5

        .save-btn
          flex: 1
          height: 44px
          border: none
          border-radius: 22px
          font-size: 14px
          font-weight: 500
          color: #fff
          background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
          cursor: pointer
          transition: all 0.2s

          &:hover
            background: linear-gradient(135deg, #ff5252, #ff7777)

  .slide-up-enter-active, .slide-up-leave-active
    transition: transform 0.3s ease

  .slide-up-enter, .slide-up-leave-active
    .address-modal, .add-address-modal, .coupon-modal
      transform: translateY(100%)

  .slide-up-enter-to, .slide-up-leave
    .address-modal, .add-address-modal, .coupon-modal
      transform: translateY(0)

  .coupon-section
    cursor: pointer

    .section-header
      border-bottom: none
      cursor: pointer

      .coupon-info
        flex: 1
        display: flex
        align-items: center
        justify-content: flex-end
        margin-right: 8px

        .coupon-name
          font-size: 13px
          color: #666
          margin-right: 8px

        .coupon-discount
          font-size: 14px
          font-weight: 600
          color: #ff6b6b

        .coupon-available
          font-size: 13px
          color: #ff6b6b

        .coupon-none
          font-size: 13px
          color: #999

      .arrow
        color: #ccc
        font-size: 16px

  .coupon-mask
    position: fixed
    top: 0
    left: 0
    right: 0
    bottom: 0
    background: rgba(0, 0, 0, 0.5)
    display: flex
    align-items: flex-end
    justify-content: center
    z-index: 200
    backdrop-filter: blur(2px)

    &.fade-enter-active, &.fade-leave-active
      transition: opacity 0.3s

    &.fade-enter, &.fade-leave-active
      opacity: 0

    .coupon-modal
      width: 100%
      max-height: 70%
      background: #fff
      border-radius: 16px 16px 0 0
      overflow: hidden
      display: flex
      flex-direction: column

      .modal-header
        display: flex
        align-items: center
        justify-content: space-between
        padding: 16px 20px
        border-bottom: 1px solid #f0f0f0
        background: #fafafa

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
        flex: 1
        overflow-y: auto
        padding: 10px 0

        .coupon-list
          .coupon-item
            display: flex
            align-items: center
            padding: 14px 16px
            border-bottom: 1px solid #f5f5f5
            cursor: pointer
            transition: background 0.2s
            position: relative
            margin: 10px 16px
            border-radius: 12px
            background: linear-gradient(135deg, #fff5f5, #fff)
            border: 1px solid #ffdddd

            &:last-child
              border-bottom: none

            &:hover
              background: linear-gradient(135deg, #ffe5e5, #fff)

            &.active
              background: linear-gradient(135deg, #fff0f0, #fff)
              border-color: #ff6b6b

            &.disabled
              opacity: 0.6
              cursor: not-allowed
              background: #fafafa
              border-color: #e8e8e8

              .coupon-left
                background: linear-gradient(135deg, #e8e8e8, #f0f0f0)

                .symbol, .value
                  color: #999

                .coupon-condition
                  color: #bbb

              .coupon-name
                color: #999

              .coupon-tip
                color: #bbb

            .coupon-left
              width: 80px
              padding: 10px 0
              background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
              border-radius: 8px 0 0 8px
              display: flex
              flex-direction: column
              align-items: center
              justify-content: center
              flex-shrink: 0
              margin-right: 12px

              .coupon-amount
                display: flex
                align-items: baseline
                color: #fff

                .symbol
                  font-size: 14px
                  font-weight: 600

                .value
                  font-size: 24px
                  font-weight: 700

              .coupon-condition
                font-size: 11px
                color: rgba(255, 255, 255, 0.9)
                margin-top: 4px

            .coupon-middle
              flex: 1
              min-width: 0

              .coupon-name
                font-size: 14px
                font-weight: 500
                color: #333
                margin-bottom: 4px

              .coupon-tip
                font-size: 12px
                color: #ff6b6b

            .coupon-right
              flex-shrink: 0
              margin-left: 10px

              .coupon-radio
                width: 20px
                height: 20px
                border-radius: 50%
                border: 2px solid #d9d9d9
                display: flex
                align-items: center
                justify-content: center

                .radio-inner
                  width: 10px
                  height: 10px
                  border-radius: 50%
                  background: linear-gradient(135deg, #ff6b6b, #ff8e8e)

              .coupon-status
                font-size: 12px
                color: #999

            &.active
              .coupon-radio
                border-color: #ff6b6b

          .no-coupon-tip
            text-align: center
            padding: 40px 20px

            i
              font-size: 48px
              color: #ddd
              margin-bottom: 12px

            p
              font-size: 14px
              color: #999

      .modal-footer
        display: flex
        padding: 12px 16px
        border-top: 1px solid #f0f0f0
        background: #fff
        gap: 12px

        .not-use-btn
          flex: 1
          height: 44px
          border: 1px solid #d9d9d9
          border-radius: 22px
          font-size: 14px
          color: #666
          background: #fafafa
          cursor: pointer
          transition: all 0.2s

          &:hover
            background: #f5f5f5

        .confirm-btn
          flex: 1
          height: 44px
          border: none
          border-radius: 22px
          font-size: 14px
          font-weight: 500
          color: #fff
          background: linear-gradient(135deg, #ff6b6b, #ff8e8e)
          cursor: pointer
          transition: all 0.2s

          &:hover
            background: linear-gradient(135deg, #ff5252, #ff7777)

  .summary-section
    .summary-list
      .summary-item.discount-item
        .value.discount
          color: #ff6b6b
</style>
