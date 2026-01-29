<script setup lang="ts">
import { useRouter } from 'vue-router';

 
   const props= defineProps<{
        rightText?:string,
        title?:string
    }>()
  
    const emit = defineEmits<{
        (e:'click-right'):void,
    }>()
      const clickRightText=()=>{
        emit('click-right')
    }
    const router= useRouter()
    const clickLeft=()=>{
       if(history.state?.back){
        router.back()
       }else{
        router.push('/')
       }
    }
</script>
<template>
  <div>
    <van-nav-bar 
    left-arrow 
    fixed 
    @click-left="clickLeft"
    @click-right="clickRightText"
    :right-text="rightText" 
    :title="title" />
  </div>
</template>
<style scoped lang="scss">
    :deep(){
        .van-nav-bar{
            &__arrow{
                color: var(--cp-text1);
                font-size: 18px;
            }
            &__title{
                font-size: 15px;
            }
        }
    }
</style>