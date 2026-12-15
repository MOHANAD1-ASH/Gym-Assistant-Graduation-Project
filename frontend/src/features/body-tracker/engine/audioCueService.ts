export function speakFeedbackCue(message: string, lang: 'en' | 'ar' = 'en') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = lang === 'ar' ? 'ar-EG' : 'en-US';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
