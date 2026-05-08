import { ref, watch, onUnmounted } from 'vue'

export function useTypewriter(phrases, typingSpeed = 100, deletingSpeed = 50, pauseDuration = 1500) {
  const displayedText = ref('')
  const currentPhraseIndex = ref(0)
  const isDeleting = ref(false)
  let timeoutId = null

  const type = () => {
    const currentPhrase = phrases[currentPhraseIndex.value]
    
    if (isDeleting.value) {
      // Delete mode
      displayedText.value = currentPhrase.substring(0, displayedText.value.length - 1)
      
      if (displayedText.value.length === 0) {
        isDeleting.value = false
        currentPhraseIndex.value = (currentPhraseIndex.value + 1) % phrases.length
        timeoutId = setTimeout(type, 200)
      } else {
        timeoutId = setTimeout(type, deletingSpeed)
      }
    } else {
      // Type mode
      displayedText.value = currentPhrase.substring(0, displayedText.value.length + 1)
      
      if (displayedText.value.length === currentPhrase.length) {
        // Pause before deleting
        timeoutId = setTimeout(() => {
          isDeleting.value = true
          timeoutId = setTimeout(type, deletingSpeed)
        }, pauseDuration)
      } else {
        timeoutId = setTimeout(type, typingSpeed)
      }
    }
  }

  timeoutId = setTimeout(type, 500)

  onUnmounted(() => {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
  })

  return {
    displayedText
  }
}
