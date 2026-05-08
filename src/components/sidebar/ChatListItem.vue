<template>
  <div 
    class="chat-item"
    :class="{ active: isActive }"
    @click="selectChat"
  >
    <Avatar 
      :src="user.avatar" 
      :alt="user.name"
      :size="50"
      :show-dot="true"
      :is-online="isUserOnline"
    />
    
    <div class="chat-item__info">
      <div class="chat-item__top">
        <span class="chat-item__name">{{ user.name }}</span>
        <span class="chat-item__time">{{ formattedTime }}</span>
      </div>
      
      <div class="chat-item__bottom">
        <span class="chat-item__preview">{{ lastMessagePreview }}</span>
        
        <div class="chat-item__right">
          <div v-if="isTyping" class="typing-indicator-small">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
          </div>
          
          <Badge v-else-if="unreadCount > 0" :count="unreadCount" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { format } from 'date-fns'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import { useChatStore } from '@/stores/chatStore'
import { useUserStore } from '@/stores/userStore'

const props = defineProps({
  user: {
    type: Object,
    required: true
  },
  isActive: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['select'])

const chatStore = useChatStore()
const userStore = useUserStore()

const isUserOnline = computed(() => userStore.isUserOnline(props.user.id))
const unreadCount = computed(() => chatStore.unreadCount(props.user.id))
const isTyping = computed(() => chatStore.isTyping(props.user.id))

const lastMessage = computed(() => chatStore.lastMessage(props.user.id))

const lastMessagePreview = computed(() => {
  if (isTyping.value) return 'typing...'
  if (!lastMessage.value) return props.user.about || 'No messages yet'
  
  const text = lastMessage.value.text
  return text.length > 25 ? text.substring(0, 25) + '...' : text
})

const formattedTime = computed(() => {
  if (!lastMessage.value) return ''
  
  const messageDate = new Date(lastMessage.value.timestamp)
  const now = new Date()
  const diffInHours = (now - messageDate) / (1000 * 60 * 60)
  
  if (diffInHours < 24) {
    return format(messageDate, 'HH:mm')
  } else if (diffInHours < 48) {
    return 'Yesterday'
  } else {
    return format(messageDate, 'MMM d')
  }
})

const selectChat = () => {
  emit('select', props.user.id)
}
</script>

<style scoped>
.chat-item {
  display: flex;
  align-items: center;
  padding: var(--space-sm) var(--space-md);
  gap: var(--space-md);
  cursor: pointer;
  border-bottom: 1px solid var(--border);
  transition: var(--transition);
  min-height: 72px;
}

.chat-item:hover {
  background: var(--bg-hover);
}

.chat-item.active {
  background: var(--bg-active);
}

.chat-item__info {
  flex: 1;
  overflow: hidden;
}

.chat-item__top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 2px;
}

.chat-item__name {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--text-primary);
}

.chat-item__time {
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
}

.chat-item__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chat-item__preview {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 200px;
}

.chat-item__right {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.typing-indicator-small {
  display: flex;
  gap: 2px;
  padding: 2px 4px;
  background: var(--accent);
  border-radius: var(--radius-pill);
}

.typing-dot {
  width: 4px;
  height: 4px;
  border-radius: var(--radius-circle);
  background: white;
  animation: typingBounce 1.2s infinite ease-in-out;
}

.typing-dot:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typingBounce {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.4;
  }
  30% {
    transform: translateY(-3px);
    opacity: 1;
  }
}
</style>
