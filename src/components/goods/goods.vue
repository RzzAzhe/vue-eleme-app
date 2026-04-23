<template>
  <div>
    <div class="goods">
      <div class="menu-wrapper" ref="menuWrapper">
        <ul>
          <li v-for="(item,index) in goods" class="menu-item" :class="{'current':currentIndex===index}"
              @click="selectMenu(index,$event)">
          <span class="text border-1px">
            <span v-show="item.type>0" class="icon" :class="classMap[item.type]"></span>{{item.name}}
          </span>
          </li>
        </ul>
      </div>
      <div class="foods-wrapper" ref="foodsWrapper">
        <ul>
          <li v-for="item in goods" class="food-list" ref="foodList">
            <h1 class="title">{{item.name}}</h1>
            <ul>
              <li @click="selectFood(food,$event)" v-for="food in item.foods" class="food-item border-1px">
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
      <shopcart ref="shopcart" :selectFoods="selectFoods" :deliveryPrice="seller.deliveryPrice"
                :minPrice="seller.minPrice" :seller="seller"></shopcart>
    </div>
    <food @add="addFood" :food="selectedFood" ref="food"></food>
  </div>
</template>

<script>
  import BScroll from 'better-scroll';
  import shopcart from 'components/shopcart/shopcart';
  import cartcontrol from 'components/cartcontrol/cartcontrol';
  import food from 'components/food/food';
  const response = require('../../common/data/goods.json');

  const ERR_OK = 0;

  export default {
    props: {
      seller: {
        type: Object,
        default() {
          return {
            deliveryPrice: 0,
            minPrice: 0
          };
        }
      }
    },
    data() {
      return {
        goods: [],
        listHeight: [],
        scrollY: 0,
        selectedFood: {}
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
      }
    },
    created() {
      this.classMap = ['decrease', 'discount', 'special', 'invoice', 'guarantee'];

      // this.$http.get('/api/goods').then((response) => {
      //   response = response.body;
      //   if (response.errno === ERR_OK) {
      //     this.goods = response.data;
      //     this.$nextTick(() => {
      //       this._initScroll();
      //       this._calculateHeight();
      //     });
      //   }
      // });

      if (response.errno === ERR_OK) {
        this.goods = response.data;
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
        // 体验优化,异步执行下落动画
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

  .goods
    display: flex
    position: absolute
    top: 174px
    bottom: 46px
    width: 100%
    overflow: hidden
    background: #f5f5f5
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
            background: linear-gradient(180deg, #ff6b6b, #ff8e8e)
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
            bg-image('decrease_3')
          &.discount
            bg-image('discount_3')
          &.guarantee
            bg-image('guarantee_3')
          &.invoice
            bg-image('invoice_3')
          &.special
            bg-image('special_3')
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
        border-left: 3px solid #ff6b6b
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
</style>
