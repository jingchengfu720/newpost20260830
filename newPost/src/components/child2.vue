<template>
    <div class="pd">{{ pdata1 }}</div>
</template>
<script setup>
import { inject } from 'vue'
 const pdata1 = inject('pdata1')
</script>
<style scoped>
  .pd {
    width:200px;
    height: 200px;
    background: rebeccapurple;
  }
</style>