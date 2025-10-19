<script setup lang="ts">
import {
  getGuessLikeAPI,
  getHomeBannerAPI,
  getHomeCategoryAPI,
  getHotPanelAPI,
} from '@/services/home'
import CustomNavbar from './components/CustomNavbar.vue'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
import type { BannerItem, CategoryItem, HotItem } from '@/types/home'
import CategoryPanel from './components/CategoryPanel.vue'
import HotPanel from './components/HotPanel.vue'
import type { XtxGuessInstance } from '@/types/component'
import PageSkeleton from './components/PageSkeleton.vue'
import XtxSwiper from '@/components/XtxSwiper.vue' // 手动引入

//获取轮播图数据
const bannerList = ref<BannerItem[]>([])
const getHomeBannerData = async () => {
  const res = await getHomeBannerAPI()
  //console.log(res)
  bannerList.value = res.result
}

//获取前台分类
const categoryList = ref<CategoryItem[]>([])
const getHomeCategoryData = async () => {
  const res = await getHomeCategoryAPI()
  categoryList.value = res.result
  //console.log(res)
}

//获取热门推荐
const getHotPanelList = ref<HotItem[]>([])
const getHotPanelData = async () => {
  const res = await getHotPanelAPI()
  getHotPanelList.value = res.result
}
const isLoading=ref(false);
//页面加载
onLoad(async() => {
  isLoading.value=true
 await Promise.all([getHomeBannerData(), getHomeCategoryData(), getHotPanelData()])
  isLoading.value=false
})

//滚动触底
const onScrolltolower = () => {
  // console.log("滚动触底啦")
  guessRef.value?.getMore()
}

//获取猜你喜欢组件实例
const guessRef = ref<XtxGuessInstance>()

const isTriggered = ref(false)
//自定义下拉刷新被触发
const onRefresherrefresh = async () => {
  //console.log('刷新')
  //开始动画
  isTriggered.value = true
  //重置猜你喜欢组件数据
  guessRef.value?.resetData()
  await Promise.all([getHomeBannerData(), getHomeCategoryData(), getHotPanelData(),guessRef.value?.getMore()])
  
  //关闭动画
  isTriggered.value = false
}
</script>

<template>
 
  <!-- 自定义导航栏 -->
  <CustomNavbar />
  <scroll-view
    :refresher-triggered="isTriggered"
    refresher-enabled
    @refresherrefresh="onRefresherrefresh"
    class="scroll-view"
    scroll-y
    @scrolltolower="onScrolltolower"
  >
  <!-- 骨架屏 -->
   <PageSkeleton v-if="isLoading"/>
    <template v-else>
      <!-- 自定义轮播图 -->
    <XtxSwiper :list="bannerList"  />
    <!-- 分类面板 -->
    <CategoryPanel :list="categoryList" />
    <!-- 热门推荐页 -->
    <HotPanel :list="getHotPanelList" />
    <!-- 猜你喜欢 -->
    <XtxGuess ref="guessRef" />
    </template>
  </scroll-view>
</template>

<style lang="scss">
//
page {
  background-color: #f7f7f7;
  display: flex;
  flex-direction: column;
  height: 100%;
}
.scroll-view {
  flex: 1;
}
</style>
