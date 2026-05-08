<template>
  <div class="chat-header">
    <button v-if="isMobile" @click="handleBack" class="back-btn">
      <ArrowLeftIcon class="icon" />
    </button>
    
    <Avatar 
      :src="user.avatar" 
      :alt="user.name"
      :size="40"
      :show-dot="true"
      :is-online="isUserOnline"
    />
    
    <div class="chat-header__info">
      <div class="chat-header__name">{{ user.name }}</div>
      <div class="chat-header__status">
        <span v-if="isTyping">typing...</span>
        <span v-else-if="isUserOnline">online</span>
        <span v-else>offline</span>
      </div>
    </div>
    
    <div class="chat-header__actions">
      <button class="icon-btn">
        <VideoCameraIcon class="icon" />
      </button>
      
      <button class="icon-btn">
        <PhoneIcon class="icon" />
      </button>
      
      <button class="icon-btn">
        <MagnifyingGlassIcon class="icon" />
      </button>
      
      <button class="icon-btn">
        <EllipsisVerticalIcon class="icon" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useWindowSize } from '@vueuse/core'
import { 
  ArrowLeftIcon, 
  VideoCameraIcon, 
  PhoneIcon, 
  MagnifyingGlassIcon, 
  EllipsisVerticalIcon 
} from '@heroicons/vue/24/outline'
import Avatar from '@/components/ui/Avatar.vue'
import { useChatStore } from '@/stores/chatStore'
import { useUserStore } from '@/stores/userStore'

const props = defineProps({
  user: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['back'])

const { width } = useWindowSize()
const isMobile = computed(() => width.value < 768)

const chatStore = useChatStore()
const userStore = useUserStore()

const isUserOnline = computed(() => userStore.isUserOnline(props.user.id))
const isTyping = computed(() => chatStore.isTyping(props.user.id))

const handleBack = () => {
  emit('back')
}
</script>

<style scoped>
.chat-header {
  display: flex;
  align-items: center;
  padding: var(--space-sm) var(--space-md);
  background: var(--bg-sidebar-header);
  border-bottom: 1px solid var(--border);
  height: 60px;
  min-height: 60px;
  gap: var(--space-md);
}

.back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-circle);
  color: var(--text-secondary);
  transition: var(--transition);
}

.back-btn:hover {
  background: var(--bg-hover);
}

.chat-header__info {
  flex: 1;
}

.chat-header__name {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--text-primary);
}

.chat-header__status {
  font-size: var(--font-size-sm);
  color: var(--accent);
}

.chat-header__actions {
  display: flex;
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

.icon {
  width: 20px;
  height: 20px;
}
</style>
