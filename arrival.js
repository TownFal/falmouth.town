// Keep recovery available even when the application bundle cannot start.
(() => {
  const splash = document.getElementById('boot')
  const message = splash.querySelector('[role=status]')
  const retry = splash.querySelector('button')
  retry.onclick = () => location.reload()
  function warn(text) {
    message.textContent = text
    retry.hidden = false
  }
  const timer = setTimeout(() => warn('Still loading Falmouth. You can wait or try again.'), 25000)
  function failed(event) {
    if (event.target instanceof HTMLScriptElement || event.error) {
      clearTimeout(timer)
      warn('Falmouth couldn’t start. Check your connection and retry.')
    }
  }
  window.addEventListener('error', failed, true)
  window.addEventListener('vasta:started', () => {
    clearTimeout(timer)
    window.removeEventListener('error', failed, true)
    splash.remove()
  }, { once: true })
})()
