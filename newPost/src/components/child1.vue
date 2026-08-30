<template>
    <button @click="child1action">child1</button>
    
</template>
<script setup>
import { inject } from 'vue'
  const pdata1 = inject('pdata1')
  let a = 1
  function child1action (){
    // pdata1.value = 'hahahaha11111111111111122222222222333333333',
    a++
    a>2?pdata1.value='fjc':'cccc'
    console.log(a)
  }
</script>