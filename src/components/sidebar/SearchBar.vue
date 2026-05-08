<template>
  <div class="search-bar">
    <div class="search-bar__inner">
      <MagnifyingGlassIcon class="search-icon" />
      <input 
        v-model="searchQuery"
        type="text" 
        placeholder="Search or start new chat"
        class="search-bar__input"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'

const searchQuery = ref('')

const emit = defineEmits(['search'])

watch(searchQuery, (newQuery) => {
  emit('search', newQuery)
})
</script>

<style scoped>
.search-bar {
  padding: var(--space-xs) var(--space-md);
  background: var(--bg-sidebar);
}

.search-bar__inner {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  background: var(--bg-search);
  border-radius: var(--radius-pill);
  padding: var(--space-xs) var(--space-md);
  height: 38px;
}

.search-icon {
  width: 16px;
  height: 16px;
  color: var(--text-muted);
}

.search-bar__input {
  flex: 1;
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  background: transparent;
}

.search-bar__input::placeholder {
  color: var(--text-muted);
}
</style>
