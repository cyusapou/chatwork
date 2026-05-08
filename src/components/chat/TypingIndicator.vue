<template>
  <div v-if="isTyping" class="typing">
    <span>{{ userName }}</span>
    <div class="typing__dots">
      <div class="typing__dot"></div>
      <div class="typing__dot"></div>
      <div class="typing__dot"></div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isTyping: {
    type: Boolean,
    default: false
  },
  userName: {
    type: String,
    default: 'Someone'
  }
})
</script>

<style scoped>
.typing {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-xs) var(--space-md);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.typing__dots {
  display: flex;
  gap: 3px;
}

.typing__dot {
  width: 6px;
  height: 6px;
  border-radius: var(--radius-circle);
  background: var(--text-secondary);
  animation: typingBounce 1.2s infinite ease-in-out;
}

.typing__dot:nth-child(2) {
  animation-delay: 0.2s;
}

.typing__dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typingBounce {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.4;
  }
  30% {
    transform: translateY(-6px);
    opacity: 1;
  }
}
</style>
