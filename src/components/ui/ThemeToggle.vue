<template>
  <button @click="toggleTheme" class="theme-toggle">
    <SunIcon v-if="isDark" class="icon" />
    <MoonIcon v-else class="icon" />
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { SunIcon, MoonIcon } from '@heroicons/vue/24/outline'
import { useThemeStore } from '@/stores/themeStore'

const themeStore = useThemeStore()

const isDark = computed(() => themeStore.isDark)

const toggleTheme = () => {
  themeStore.toggleTheme()
}
</script>

<style scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-circle);
  color: var(--text-secondary);
  transition: var(--transition);
}

.theme-toggle:hover {
  background: var(--bg-hover);
}

.icon {
  width: 20px;
  height: 20px;
}
</style>
