<template>
  <div class="avatar" :style="{ width: `${size}px`, height: `${size}px` }">
    <img 
      :src="src" 
      :alt="alt"
      class="avatar__img"
      :style="{ width: `${size}px`, height: `${size}px` }"
    />
    <div 
      v-if="showDot" 
      class="avatar__dot"
      :class="{ online: isOnline, offline: !isOnline }"
    ></div>
  </div>
</template>

<script setup>
defineProps({
  src: {
    type: String,
    required: true
  },
  alt: {
    type: String,
    default: 'Avatar'
  },
  size: {
    type: Number,
    default: 42
  },
  showDot: {
    type: Boolean,
    default: false
  },
  isOnline: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.avatar {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
}

.avatar__img {
  border-radius: var(--radius-circle);
  object-fit: cover;
}

.avatar__dot {
  position: absolute;
  bottom: 1px;
  right: 1px;
  width: 11px;
  height: 11px;
  border-radius: var(--radius-circle);
  border: 2px solid var(--bg-sidebar);
}

.avatar__dot.online {
  background: var(--online);
}

.avatar__dot.offline {
  background: var(--offline);
}
</style>
