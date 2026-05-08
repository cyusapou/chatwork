<template>
  <transition name="splash-fade">
    <div v-if="isVisible" class="splash-overlay">
      <div class="splash-content">
        <div class="splash-logo">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" fill="currentColor"/>
          </svg>
        </div>
        <div class="splash-text">
          <h2>Powered by</h2>
          <h1>DOCKS</h1>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  duration: {
    type: Number,
    default: 2000
  }
})

const emit = defineEmits(['complete'])

const isVisible = ref(true)
const router = useRouter()

onMounted(() => {
  setTimeout(() => {
    isVisible.value = false
    emit('complete')
  }, props.duration)
})
</script>

<style scoped>
.splash-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #00a884 0%, #008f72 100%);
  z-index: 9999;
}

.splash-content {
  text-align: center;
  color: white;
  animation: splash-bounce 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.splash-logo {
  margin-bottom: 30px;
  animation: splash-scale 0.6s ease-out;
}

.splash-logo svg {
  filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.2));
  color: white;
}

.splash-text h2 {
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 2px;
  text-transform: uppercase;
  opacity: 0.9;
  margin: 0;
}

.splash-text h1 {
  font-size: 48px;
  font-weight: 700;
  letter-spacing: 4px;
  margin: 10px 0 0 0;
  text-transform: uppercase;
}

@keyframes splash-bounce {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes splash-scale {
  0% {
    transform: scale(0.8);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.splash-fade-enter-active,
.splash-fade-leave-active {
  transition: opacity 0.5s ease;
}

.splash-fade-enter-from,
.splash-fade-leave-to {
  opacity: 0;
}
</style>
