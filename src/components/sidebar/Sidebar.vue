<template>
  <div class="sidebar-panel" :class="{ hidden: isMobileHidden }">
    <SidebarHeader />
    
    <SearchBar @search="handleSearch" />
    
    <div class="chat-list">
      <ChatListItem
        v-for="user in filteredUsers"
        :key="user.id"
        :user="user"
        :is-active="activeUserId === user.id"
        @select="handleChatSelect"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useChatStore } from '@/stores/chatStore'
import { useUserStore } from '@/stores/userStore'
import { useOnlineStatus } from '@/composables/useOnlineStatus'
import SidebarHeader from './SidebarHeader.vue'
import SearchBar from './SearchBar.vue'
import ChatListItem from './ChatListItem.vue'

const props = defineProps({
  mobileHidden: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['select-chat'])

const chatStore = useChatStore()
const userStore = useUserStore()

const searchQuery = ref('')
const isMobileHidden = computed(() => props.mobileHidden)
const isMobile = computed(() => window.innerWidth <= 768)

const activeUserId = computed(() => chatStore.activeUserId)

const updateMobileHidden = (hidden) => {
  isMobileHidden.value = hidden
}

const filteredUsers = computed(() => {
  let users = userStore.users
  
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    users = users.filter(user => 
      user.name.toLowerCase().includes(query) ||
      user.about.toLowerCase().includes(query)
    )
  }
  
  return users.sort((a, b) => {
    const aOnline = userStore.isUserOnline(a.id)
    const bOnline = userStore.isUserOnline(b.id)
    
    if (aOnline && !bOnline) return -1
    if (!aOnline && bOnline) return 1
    
    const aUnread = chatStore.unreadCount(a.id)
    const bUnread = chatStore.unreadCount(b.id)
    
    if (aUnread > bUnread) return -1
    if (aUnread < bUnread) return 1
    
    return 0
  })
})

const handleSearch = (query) => {
  searchQuery.value = query
}

const handleChatSelect = (userId) => {
  chatStore.setActiveConversation(userId)
  emit('select-chat')
}

const showSidebar = () => {
  if (isMobile.value) {
    // Sidebar will be shown via parent component
  }
}

const hideSidebar = () => {
  if (isMobile.value) {
    // Sidebar will be hidden via parent component
  }
}

onMounted(() => {
  userStore.initializeStatuses()
  useOnlineStatus()
})
</script>

<style scoped>
.sidebar-panel {
  width: 30%;
  min-width: 340px;
  max-width: 420px;
  height: 100%;
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--border);
  background: var(--bg-sidebar);
}

.chat-list {
  flex: 1;
  overflow-y: auto;
}

.chat-list::-webkit-scrollbar {
  width: 6px;
}

.chat-list::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 3px;
}

@media (max-width: 767px) {
  .sidebar-panel {
    width: 100vw;
    min-width: unset;
    max-width: unset;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 10;
    transition: transform 0.3s ease;
  }
  
  .sidebar-panel.hidden {
    transform: translateX(-100%);
  }
}

@media (min-width: 768px) and (max-width: 1024px) {
  .sidebar-panel {
    width: 35%;
    min-width: 280px;
  }
}
</style>
