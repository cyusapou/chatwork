<template>
  <div class="chat-panel" :class="{ hidden: isMobileHidden }">
    <div v-if="activeUser" class="chat-window">
      <ChatHeader 
        :user="activeUser"
        @back="handleBack"
      />
      
      <div class="messages-area" ref="messagesContainer">
        <MessageBubble
          v-for="message in messages"
          :key="message.id"
          :message="message"
        />
        
        <TypingIndicator
          :is-typing="isTyping"
          :user-name="activeUser.name"
        />
        
        <div ref="messagesEnd"></div>
      </div>
      
      <div class="input-bar">
        <EmojiPickerWrapper @emoji-select="handleEmojiSelect" />
        
        <textarea 
             class="input-bar__field" 
             ref="messageInput"
             v-model="messageText"
             @keydown="handleKeyDown"
             placeholder="Type a message"
             rows="1">
        </textarea>
        
        <button 
          @click="sendMessage" 
          class="send-btn"
          :disabled="!messageText || !messageText.trim()"
        >
          <PaperAirplaneIcon class="icon" />
        </button>
      </div>
    </div>
    
    <div v-else class="chat-empty-state">
      <div class="empty-icon">
        <ChatBubbleLeftRightIcon />
      </div>
      <h2>Kigali ChatHub</h2>
      <p>Select a chat to start messaging</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import { useWindowSize } from '@vueuse/core'
import { ChatBubbleLeftRightIcon, PaperAirplaneIcon } from '@heroicons/vue/24/outline'
import { useChatStore } from '@/stores/chatStore'
import { useUserStore } from '@/stores/userStore'
import { useMessageSimulator } from '@/composables/useMessageSimulator'
import ChatHeader from './ChatHeader.vue'
import MessageBubble from './MessageBubble.vue'
import TypingIndicator from './TypingIndicator.vue'
import EmojiPickerWrapper from './EmojiPickerWrapper.vue'

const props = defineProps({
  mobileHidden: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['back'])

const chatStore = useChatStore()
const userStore = useUserStore()

const { width } = useWindowSize()
const isMobile = computed(() => width.value < 768)
const isMobileHidden = computed(() => props.mobileHidden)

const messagesContainer = ref(null)
const messagesEnd = ref(null)
const messageInput = ref(null)

const messageText = ref('')

const activeUserId = computed(() => chatStore.activeUserId)
const activeUser = computed(() => {
  return activeUserId.value ? userStore.getUserById(activeUserId.value) : null
})

const messages = computed(() => {
  return activeUserId.value ? chatStore.getConversation(activeUserId.value) : []
})

const isTyping = computed(() => {
  return activeUserId.value ? chatStore.isTyping(activeUserId.value) : false
})

const scrollToBottom = () => {
  nextTick(() => {
    messagesEnd.value?.scrollIntoView({ behavior: 'smooth' })
  })
}

const handleKeyDown = (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    sendMessage()
  }
}

const handleEmojiSelect = (emoji) => {
  messageText.value += emoji
  if (messageInput.value) {
    messageInput.value.focus()
  }
}

const sendMessage = () => {
  const text = messageText.value.trim()
  
  if (!text || !activeUserId.value) {
    return
  }
  
  chatStore.sendMessage(activeUserId.value, text)
  
  // Trigger response from simulation
  if (messageSimulator && messageSimulator.respondToUserMessage) {
    messageSimulator.respondToUserMessage()
  }
  
  messageText.value = ''
  
  scrollToBottom()
}

const handleBack = () => {
  emit('back')
}

watch(messages, scrollToBottom)


let messageSimulator = null

watch(activeUserId, (newUserId) => {
  scrollToBottom()
  
  if (newUserId) {
    messageSimulator = useMessageSimulator(activeUserId)
  }
})

onMounted(() => {
  if (activeUserId.value) {
    messageSimulator = useMessageSimulator(activeUserId)
    scrollToBottom()
  }
})
</script>

<style scoped>
.chat-panel {
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--bg-chat);
  background-attachment: fixed;
  position: relative;
}


.chat-window {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.messages-area {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-md);
  padding-bottom: 80px;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  scroll-behavior: smooth;
}

.messages-area::-webkit-scrollbar {
  width: 6px;
}

.messages-area::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 3px;
}

.input-bar {
  display: flex;
  align-items: center;
  padding: var(--space-sm) var(--space-md);
  background: var(--bg-input-bar);
  gap: var(--space-sm);
  min-height: 62px;
  position: sticky;
  bottom: 0;
  z-index: 10;
  border-top: 1px solid var(--border);
}

.input-bar__field {
  flex: 1;
  background: var(--bg-panel);
  border-radius: var(--radius-pill);
  padding: 9px var(--space-md);
  font-size: var(--font-size-base);
  color: var(--text-primary);
  max-height: 100px;
  overflow-y: auto;
  outline: none;
  border: none;
  resize: none;
  font-family: inherit;
  line-height: 1.4;
}

.input-bar__field:focus {
  outline: none;
}

.input-bar__field::placeholder {
  color: var(--text-muted);
}

.send-btn {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-circle);
  background: var(--accent);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
  cursor: pointer;
  border: none;
}

.send-btn:hover:not(:disabled) {
  background: var(--accent-dark);
}

.send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.icon {
  width: 18px;
  height: 18px;
}

.chat-empty-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
  color: var(--text-secondary);
}

.empty-icon {
  width: 80px;
  height: 80px;
  color: var(--text-muted);
}

.empty-icon svg {
  width: 100%;
  height: 100%;
}

.chat-empty-state h2 {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
}

.chat-empty-state p {
  font-size: var(--font-size-base);
  color: var(--text-secondary);
}

@media (max-width: 767px) {
  .chat-panel {
    width: 100vw;
    position: absolute;
    top: 0;
    left: 0;
  }
  
  .chat-panel.hidden {
    display: none;
  }
}
</style>
