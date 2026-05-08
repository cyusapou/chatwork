import { useChatStore } from '@/stores/chatStore'

export function useTypingIndicator(userId) {
  const chatStore = useChatStore()
  
  chatStore.setTyping(userId, true)
  
  const typingDuration = Math.random() * 3000 + 2000
  
  return new Promise((resolve) => {
    setTimeout(() => {
      chatStore.setTyping(userId, false)
      resolve()
    }, typingDuration)
  })
}
