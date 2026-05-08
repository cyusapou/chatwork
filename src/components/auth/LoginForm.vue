<template>
  <div class="auth-page">
    <SplashScreen v-if="showSplash" @complete="handleSplashComplete" />
    
    <!-- Left side - Visual/Image -->
    <div class="auth-visual">
      <div class="visual-content">
        <svg class="visual-icon" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Chat bubbles -->
          <g>
<rect x="30" y="30" width="80" height="40" rx="8" fill="#00a884" opacity="0.38"/>
<path d="M110 50 L120 60 L110 65 Z" fill="#00a884" opacity="0.38"/>
            
<rect x="90" y="80" width="80" height="40" rx="8" fill="#00a884" opacity="0.48"/>
<path d="M90 100 L80 110 L90 115 Z" fill="#00a884" opacity="0.48"/>
            
<rect x="20" y="130" width="90" height="40" rx="8" fill="#00a884" opacity="0.38"/>
<path d="M110 150 L120 160 L110 165 Z" fill="#00a884" opacity="0.38"/>
          </g>
          
          <!-- People icons -->
          <circle cx="50" cy="150" r="6" fill="#00a884"/>
          <circle cx="140" cy="100" r="6" fill="#00a884"/>
        </svg>
        
        <h2 class="visual-title">Connect & Chat</h2>
        <p class="visual-subtitle">{{ typewriterText }}</p>
        <span class="cursor">|</span>
      </div>
    </div>
    
    <!-- Right side - Login Form -->
    <div class="auth-form-container">
      <div class="auth-card">
        <div class="auth-logo">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" fill="currentColor"/>
          </svg>
        </div>
        
        <h1 class="auth-title">Welcome Back</h1>
        <p class="auth-subtitle">Sign in to continue to Kigali ChatHub</p>
        
        <form @submit.prevent="handleLogin" class="auth-form">
          <div class="auth-field">
            <label for="email">Email</label>
            <input 
              id="email"
              v-model="form.email" 
              type="email" 
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div class="auth-field">
            <label for="password">Password</label>
            <input 
              id="password"
              v-model="form.password" 
              type="password" 
              placeholder="Enter your password"
              required
            />
          </div>
          
          <button type="submit" class="auth-btn" :disabled="loading">
            {{ loading ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>
        
        <p class="auth-link">
          Don't have an account? 
          <router-link to="/register">Sign up</router-link>
        </p>
        
        <div class="demo-credentials">
          <p class="demo-title">Demo Credentials:</p>
          <p>akima@dev.rw / pass123</p>
          <p>claude@dev.rw / pass123</p>
          <p>docks@dev.rw / pass123</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useTypewriter } from '@/composables/useTypewriter'
import SplashScreen from './SplashScreen.vue'

const router = useRouter()
const authStore = useAuthStore()

const phrases = [
  'You can text anywhere',
  'Share your thoughts',
  'Chat with anyone',
  'Stay connected always',
  'Have fun conversations'
]

const { displayedText: typewriterText } = useTypewriter(phrases, 80, 40, 1500)

const form = ref({
  email: '',
  password: ''
})

const loading = ref(false)
const showSplash = ref(false)

const handleLogin = async () => {
  loading.value = true
  
  try {
    const success = authStore.login(form.value.email, form.value.password)
    
    if (success) {
      showSplash.value = true
    } else {
      alert('Invalid email or password')
    }
  } catch (error) {
    alert('Login failed. Please try again.')
  } finally {
    loading.value = false
  }
}

const handleSplashComplete = () => {
  router.push('/chat')
}
</script>

<style scoped>
.auth-page {
  height: 100vh;
  display: flex;
  background: var(--bg-app);
  overflow: hidden;
}

/* Left side - Visual */
.auth-visual {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--accent) 0%, var(--accent-dark) 100%);
  padding: var(--space-xl);
}

.visual-content {
  text-align: center;
color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  margin-top: -85px;

}

.visual-icon {
  width: 200px;
  height: 200px;
  margin-bottom: var(--space-lg);
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15));
}

.visual-title {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: var(--space-md);
  order: -1;
}

.visual-subtitle {
  font-size: var(--font-size-base);
opacity: 1;
  text-shadow: 0 2px 10px rgba(0,0,0,0.25);
  max-width: 280px;
  min-height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cursor {
  color: white;
  font-weight: 700;
  animation: blink 0.7s infinite;
  font-size: 18px;
}

@keyframes blink {
  0%, 49% {
    opacity: 1;
  }
  50%, 100% {
    opacity: 0;
  }
}

/* Right side - Form */
.auth-form-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-xl);
}

.auth-card {
  background: var(--bg-panel);
  border-radius: var(--radius-lg);
  padding: var(--space-xl);
  width: 100%;
  max-width: 380px;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
}

.auth-logo {
  width: 60px; 
  height: 60px;
  background: var(--accent);
  border-radius: var(--radius-circle);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.auth-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  text-align: center;
}

.auth-subtitle {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  text-align: center;
}

.auth-form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.auth-field {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.auth-field label {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  font-weight: 500;
}

.auth-field input {
  width: 100%;
  padding: 10px var(--space-md);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  background: var(--bg-app);
  color: var(--text-primary);
  transition: var(--transition);
}

.auth-field input:focus {
  border-color: var(--accent);
  outline: none;
}

.auth-btn {
  width: 100%;
  padding: 12px;
  background: var(--accent);
  color: white;
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-weight: 600;
  transition: var(--transition);
  letter-spacing: 0.5px;
  cursor: pointer;
  border: none;
}

.auth-btn:hover:not(:disabled) {
  background: var(--accent-dark);
}

.auth-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.auth-link {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.auth-link a {
  color: var(--accent); 
  font-weight: 600;
  text-decoration: none;
}

.auth-link a:hover {
  text-decoration: underline;
}

.demo-credentials {
  text-align: center;
  font-size: var(--font-size-sm);
  color: var(--text-muted);
  margin-top: var(--space-md);
  padding-top: var(--space-md);
  border-top: 1px solid var(--border);
}

.demo-title {
  font-weight: 600;
  margin-bottom: var(--space-xs);
  color: var(--text-secondary);
}

/* Mobile responsive */
@media (max-width: 768px) {
  .auth-page {
    flex-direction: column;
  }
  
  .auth-visual {
    flex: 0 0 auto;
    padding: var(--space-lg);
  }
  
  .visual-icon {
    width: 120px;
    height: 120px;
  }
  
  .visual-title {
    font-size: 24px;
  }
  
  .auth-form-container {
    flex: 1;
    padding: var(--space-md);
  }
  
  .auth-card {
    max-width: 100%;
    padding: var(--space-lg);
  }
}
</style>

