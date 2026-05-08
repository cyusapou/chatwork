<template>
  <div class="toast-container">
    <div 
      v-for="toast in toasts" 
      :key="toast.id"
      class="toast"
    >
      <div class="toast__content">
        <div class="toast__title">{{ toast.title }}</div>
        <div class="toast__body">{{ toast.body }}</div>
      </div>
      <button @click="$emit('remove', toast.id)" class="toast__close">
        ×
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  toasts: {
    type: Array,
    required: true
  }
})

defineEmits(['remove'])
</script>

<style scoped>
.toast-container {
  position: fixed;
  top: var(--space-md);
  right: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  z-index: 9999;
}

.toast {
  background: var(--bg-panel);
  border-left: 4px solid var(--accent);
  border-radius: var(--radius-md);
  padding: var(--space-sm) var(--space-md);
  box-shadow: var(--shadow-md);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  min-width: 280px;
  animation: slideIn 0.3s ease;
  color: var(--text-primary);
  font-size: var(--font-size-sm);
}

.toast__content {
  flex: 1;
}

.toast__title {
  font-weight: 600;
  margin-bottom: 2px;
}

.toast__body {
  color: var(--text-secondary);
}

.toast__close {
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  font-size: 18px;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-circle);
  transition: var(--transition);
}

.toast__close:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>
