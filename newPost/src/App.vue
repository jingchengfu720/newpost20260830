<script setup>
import {provide, ref} from 'vue'
import dataPage from './components/dataPage.vue'
import chlid1 from './components/child1.vue'
import chlid2 from './components/child2.vue'
const pdata1 = ref('我是child1xxxxxxxxxxxxxx')
const pdata2= ref('我是child2sssssssssssss')
const newName  = ref('传递')
const oldName = ref({name:'我是旧的'})
const viewdata = ref('view1')
provide('pdata1',pdata1)
provide('ppdata2',pdata2)
 function chanleDataSS (e) {
  console.log(e)
   viewdata.value =e
 }
   </script>
<template>
 
  <div>
      <h1>固定头部</h1>
      <div class="mian">
         <data-page viewdata=viewdata @chanleData="chanleDataSS"></data-page>
         <chlid1 :pdata1="pdata1"></chlid1>
         <chlid2 :pdata2="pdata2"></chlid2>
      </div>
     <router-view :class="viewdata"></router-view>
  </div>
</template>

<style scoped>
 .mian {
   height: 500px;
   width: 100%;
   background: red;
 }
 .view1 {
   height: 200px;
   background: rebeccapurple;
 }
 .view2 {
   height: 200px;
   background: red;
 }
</style>
