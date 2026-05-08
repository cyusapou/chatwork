<template>
  <div class="sidebar-header">
    <Avatar 
      :src="userAvatar" 
      :alt="userName"
      :size="40"
    />
    
    <div class="sidebar-header__actions">
      <ThemeToggle />
      
      <button class="icon-btn">
        <ChatBubbleLeftRightIcon class="icon" />
      </button>
      
      <button class="icon-btn logout-btn" @click="handleLogout" title="Logout">
        <ArrowRightOnRectangleIcon class="icon" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { ChatBubbleLeftRightIcon, ArrowRightOnRectangleIcon } from '@heroicons/vue/24/outline'
import Avatar from '@/components/ui/Avatar.vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'

const router = useRouter()
const authStore = useAuthStore()

const userName = computed(() => authStore.currentUser?.name || 'User')
const userAvatar = computed(() => `https://i.pravatar.cc/42?u=${authStore.currentUser?.id || 'default'}`)

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) var(--space-md);
  background: var(--bg-sidebar-header);
  height: 60px;
  min-height: 60px;
}

.sidebar-header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-circle);
  color: var(--text-secondary);
  transition: var(--transition);
}

.icon-btn:hover {
  background: var(--bg-hover);
}

.logout-btn {
  color: var(--text-secondary);
}

.logout-btn:hover {
  color: #d32f2f;
  background: rgba(211, 47, 47, 0.1);
}

.icon {
  width: 20px;
  height: 20px;
}
</style>
