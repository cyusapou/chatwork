import { onUnmounted } from 'vue'
import { useUserStore } from '@/stores/userStore'

export function useOnlineStatus() {
  const userStore = useUserStore()
  
  let statusInterval = null
  
  const startStatusSimulation = () => {
    statusInterval = setInterval(() => {
      const userCount = Math.floor(Math.random() * 3) + 1
      const userIds = userStore.getRandomUserIds(userCount)
      
      userIds.forEach(userId => {
        userStore.toggleOnlineStatus(userId)
      })
    }, Math.random() * 20000 + 10000)
  }
  
  startStatusSimulation()
  
  onUnmounted(() => {
    if (statusInterval) {
      clearInterval(statusInterval)
    }
  })
}
