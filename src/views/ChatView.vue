<template>
  <div class="chat-view">
    <Sidebar 
      ref="sidebarRef"
      :mobile-hidden="sidebarHidden"
      @select-chat="handleSelectChat"
    />
    <ChatWindow 
      ref="chatWindowRef"
      :mobile-hidden="!sidebarHidden"
      @back="handleBackFromChat"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useWindowSize } from '@vueuse/core'
import { useThemeStore } from '@/stores/themeStore'
import { useUserStore } from '@/stores/userStore'
import Sidebar from '@/components/sidebar/Sidebar.vue'
import ChatWindow from '@/components/chat/ChatWindow.vue'

const sidebarRef = ref(null)
const chatWindowRef = ref(null)

const themeStore = useThemeStore()
const userStore = useUserStore()
const { width } = useWindowSize()

const sidebarHidden = ref(false)

const isMobile = () => width.value < 768

const handleSelectChat = () => {
  // On mobile, hide sidebar and show chat
  if (isMobile()) {
    sidebarHidden.value = true
  }
}

const handleBackFromChat = () => {
  // On mobile, show sidebar and hide chat
  if (isMobile()) {
    sidebarHidden.value = false
  }
}

onMounted(() => {
  themeStore.initializeTheme()
  userStore.initializeStatuses()
})
</script>

<style scoped>
.chat-view {
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background: var(--bg-app);
}
</style>
