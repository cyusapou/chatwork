# TODO (Chat app UI/Notifications)

- [x] Increase opacity/contrast of “Connect & Chat” visual in `src/components/auth/LoginForm.vue`
- [ ] Enhance system notifications to include sender avatar/icon + richer message details
  - [ ] Update `src/stores/notificationStore.js` to accept icon/sender data for `new Notification()`
  - [x] Update `src/composables/useMessageSimulator.js` to pass sender avatar + better notification body
- [ ] Sanity check: verify notifications still respect `document.hidden && permission === granted`

