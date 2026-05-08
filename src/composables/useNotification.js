import { onMounted } from 'vue'
import { useNotificationStore } from '@/stores/notificationStore'

export function useNotification() {
  const notificationStore = useNotificationStore()
  
  onMounted(() => {
    // Request notification permission on app load
    notificationStore.requestPermission()
  })
  
  const notify = (title, body, tag) => {
    notificationStore.sendNotification({ title, body, tag })
  }
  
  return {
    notify,
    requestPermission: () => notificationStore.requestPermission(),
    get permission() {
      return notificationStore.notificationPermission
    }
  }
}
