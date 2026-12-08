// Web Speech API helper — narración del guía del museo

export function speak(text, { onEnd } = {}) {
  if (!('speechSynthesis' in window)) return
  stopSpeaking()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'es-MX'
  u.rate = 0.92
  u.pitch = 1
  const voices = window.speechSynthesis.getVoices()
  const es = voices.find((v) => v.lang.startsWith('es'))
  if (es) u.voice = es
  u.onend = () => onEnd?.()
  window.speechSynthesis.speak(u)
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

export function isSpeaking() {
  return 'speechSynthesis' in window && window.speechSynthesis.speaking
}
