<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useNotificationStore } from '@/stores/notificationStore'

const notificationStore = useNotificationStore()

onMounted(() => {
  // Request notification permission on app startup
  notificationStore.requestPermission()
})
</script>

<style>
#app {
  height: 100%;
  width: 100%;
  overflow: hidden;
}
</style>
