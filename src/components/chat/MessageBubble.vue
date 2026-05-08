<template>
  <div class="bubble-wrapper" :class="messageDirection">
    <div class="bubble" :class="messageDirection">
      <div class="bubble__text">{{ message.text }}</div>
      
      <div class="bubble__meta">
        <span class="bubble__time">{{ formattedTime }}</span>
        
        <div v-if="isOutgoing" class="bubble__ticks" :class="{ read: isRead }">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
          </svg>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { format } from 'date-fns'
import { useAuthStore } from '@/stores/authStore'

const props = defineProps({
  message: {
    type: Object,
    required: true
  }
})

const authStore = useAuthStore()

const isOutgoing = computed(() => props.message.fromId === authStore.currentUser?.id)
const messageDirection = computed(() => isOutgoing.value ? 'outgoing' : 'incoming')
const isRead = computed(() => props.message.status === 'read')

const formattedTime = computed(() => {
  return format(new Date(props.message.timestamp), 'HH:mm')
})
</script>

<style scoped>
.bubble-wrapper {
  display: flex;
  margin-bottom: var(--space-xs);
}

.bubble-wrapper.outgoing {
  justify-content: flex-end;
}

.bubble-wrapper.incoming {
  justify-content: flex-start;
}

.bubble {
  max-width: 65%;
  padding: 6px 10px 8px 10px;
  border-radius: var(--radius-md);
  position: relative;
  box-shadow: var(--shadow-sm);
  word-wrap: break-word;
  font-size: var(--font-size-base);
  line-height: 1.4;
}

.bubble.outgoing {
  background: var(--bg-message-out);
  border-top-right-radius: 2px;
  color: var(--text-primary);
}

.bubble.incoming {
  background: var(--bg-message-in);
  border-top-left-radius: 2px;
  color: var(--text-primary);
}

.bubble.outgoing::after {
  content: '';
  position: absolute;
  top: 0;
  right: -8px;
  width: 0;
  height: 0;
  border-left: 8px solid var(--bg-message-out);
  border-top: 8px solid transparent;
}

.bubble.incoming::after {
  content: '';
  position: absolute;
  top: 0;
  left: -8px;
  width: 0;
  height: 0;
  border-right: 8px solid var(--bg-message-in);
  border-top: 8px solid transparent;
}

.bubble__text {
  margin-bottom: 2px;
}

.bubble__meta {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 3px;
  margin-top: 2px;
}

.bubble__time {
  font-size: 11px;
  color: var(--text-muted);
}

.bubble__ticks {
  display: flex;
  color: var(--tick-default);
}

.bubble__ticks.read {
  color: var(--tick-read);
}

.bubble__ticks svg {
  width: 12px;
  height: 12px;
}
</style>
