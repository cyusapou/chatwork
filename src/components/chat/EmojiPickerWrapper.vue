<template>
  <div class="emoji-picker-wrapper" ref="pickerContainer">
    <button @click="togglePicker" class="emoji-btn">
      <FaceSmileIcon class="icon" />
    </button>
    
    <div v-if="showPicker" class="emoji-picker-dropdown">
      <emoji-picker
        @emoji-click="handleEmojiSelect"
        class="emoji-picker"
      ></emoji-picker>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { FaceSmileIcon } from '@heroicons/vue/24/outline'

const emit = defineEmits(['emoji-select'])

const showPicker = ref(false)
const pickerContainer = ref(null)

const togglePicker = () => {
  showPicker.value = !showPicker.value
}

const handleEmojiSelect = (event) => {
  const emoji = event.detail.unicode
  emit('emoji-select', emoji)
  showPicker.value = false
}

const handleClickOutside = (event) => {
  if (pickerContainer.value && !pickerContainer.value.contains(event.target)) {
    showPicker.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.emoji-picker-wrapper {
  position: relative;
  display: inline-block;
}

.emoji-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-circle);
  color: var(--text-secondary);
  transition: var(--transition);
}

.emoji-btn:hover {
  background: var(--bg-hover);
}

.icon {
  width: 20px;
  height: 20px;
}

.emoji-picker-dropdown {
  position: absolute;
  bottom: 50px;
  left: 0;
  z-index: 1000;
  background: var(--bg-panel);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}

.emoji-picker {
  width: 300px;
  height: 350px;
}
</style>
