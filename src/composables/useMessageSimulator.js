import { ref, watch, onUnmounted } from 'vue'
import { useChatStore } from '@/stores/chatStore'
import { useUserStore } from '@/stores/userStore'
import { useNotificationStore } from '@/stores/notificationStore'
import { randomMessages } from '@/data/messages'
import { useTypingIndicator } from './useTypingIndicator'

export function useMessageSimulator(activeUserId) {
  const chatStore = useChatStore()
  const userStore = useUserStore()
  const notificationStore = useNotificationStore()

  let messageTimeout = null
  let randomMessageTimeout = null

  const startMessageSimulation = () => {
    clearMessageSimulation()
    
    if (!activeUserId.value) {
      return
    }

    // Send first message after a delay, then wait for user response
    const scheduleNextMessage = () => {
      if (!activeUserId.value) return

      const user = userStore.getUserById(activeUserId.value)
      if (!user) return

      // Wait 15-30 seconds before next message
      const delay = Math.random() * 15000 + 15000
      
      messageTimeout = setTimeout(() => {
        if (!activeUserId.value) return
        
                
        useTypingIndicator(activeUserId.value).then(() => {
          const randomMessage = randomMessages[Math.floor(Math.random() * randomMessages.length)]
          chatStore.receiveMessage(activeUserId.value, randomMessage)
          
          try {
            const audio = new Audio('/notification.mp3')
            audio.play().catch(() => {})
          } catch (error) {}

notificationStore.addToast({
            title: user.name,
            body: `${randomMessage} — ${user.about || 'New message'}`,
            icon: user.avatar
          })
          
          // Schedule next message only after this one is sent
          scheduleNextMessage()
        })
      }, delay)
    }
    
    // Start the first message after 8-15 seconds
    messageTimeout = setTimeout(scheduleNextMessage, Math.random() * 7000 + 8000)
  }

  // Function to trigger response when user sends message
  const respondToUserMessage = () => {
    if (!activeUserId.value) return
    
    const user = userStore.getUserById(activeUserId.value)
    if (!user) return
    
    // Wait 2-5 seconds to show typing, then respond
    const responseDelay = Math.random() * 3000 + 2000
    
    clearTimeout(messageTimeout) // Cancel any scheduled message
    
    messageTimeout = setTimeout(() => {
      if (!activeUserId.value) return
      
            
      useTypingIndicator(activeUserId.value).then(() => {
        const responses = [
          "That's interesting!",
          "I see what you mean",
          "Tell me more about that",
          "How does that work?",
          "That sounds great!",
          "I agree with you",
          "Good point!",
          "Thanks for sharing",
          "That makes sense"
        ]
        
        const response = responses[Math.floor(Math.random() * responses.length)]
        chatStore.receiveMessage(activeUserId.value, response)
        
        try {
          const audio = new Audio('/notification.mp3')
          audio.play().catch(() => {})
        } catch (error) {}

notificationStore.addToast({
          title: user.name,
          body: `${response} — ${user.about || 'New message'}`,
          icon: user.avatar
        })
        
        // Schedule next message after response
        startMessageSimulation()
      })
    }, responseDelay)
  }

  const startRandomMessageSimulation = () => {
    clearRandomMessageSimulation()
    
        
    // Send random messages much less frequently - every 60-120 seconds
    const scheduleRandomMessage = () => {
      if (!activeUserId.value) return
      
      randomMessageTimeout = setTimeout(() => {
        const randomUserIds = userStore.getRandomUserIds(1, activeUserId.value)
        const randomUserId = randomUserIds[0]
        
        if (randomUserId && randomUserId !== activeUserId.value) {
          const user = userStore.getUserById(randomUserId)
          if (user) {
                        
            useTypingIndicator(randomUserId).then(() => {
              const randomMessage = randomMessages[Math.floor(Math.random() * randomMessages.length)]
              chatStore.receiveMessage(randomUserId, randomMessage)
              
              try {
                const audio = new Audio('/notification.mp3')
                audio.play().catch(() => {})
              } catch (error) {}

notificationStore.addToast({
                title: user.name,
                body: `${randomMessage} — ${user.about || 'New message'}`,
                icon: user.avatar
              })
            })
          }
        }
        
        // Schedule next random message
        scheduleRandomMessage()
      }, Math.random() * 60000 + 60000) // 60-120 seconds
    }
    
    // Start first random message after 45 seconds
    randomMessageTimeout = setTimeout(scheduleRandomMessage, 45000)
  }

  const clearMessageSimulation = () => {
    if (messageTimeout) {
      clearTimeout(messageTimeout)
      messageTimeout = null
    }
  }

  const clearRandomMessageSimulation = () => {
    if (randomMessageTimeout) {
      clearTimeout(randomMessageTimeout)
      randomMessageTimeout = null
    }
  }

  watch(activeUserId, (newUserId) => {
    startMessageSimulation()
  }, { immediate: true })

  startRandomMessageSimulation()

  onUnmounted(() => {
    clearMessageSimulation()
    clearRandomMessageSimulation()
  })

  return {
    startMessageSimulation,
    clearMessageSimulation,
    respondToUserMessage
  }
}
