/**
 * Utility to play a professional clinical chime and speak a patient call announcement using TTS.
 */
export function playPatientCallAnnouncement(patientName: string) {
  try {
    // 1. Play professional clinical dual-tone chime using Web Audio API
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      const audioCtx = new AudioContextClass();
      
      // Marimba-style warm clinical chime
      const playTone = (freq: number, startTime: number, duration: number) => {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, startTime);
        
        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(0.12, startTime + 0.04);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.start(startTime);
        osc.stop(startTime + duration);
      };
      
      const now = audioCtx.currentTime;
      // Ascending premium medical pager chime (G5 then C6)
      playTone(783.99, now, 0.4);       // G5 tone
      playTone(1046.50, now + 0.15, 0.6); // C6 tone
    }
  } catch (err) {
    console.warn("Audio Context clinical chime failed:", err);
  }

  // 2. Browser-native Text-To-Speech
  if ("speechSynthesis" in window) {
    // Stop any current voice readout
    window.speechSynthesis.cancel();

    // Natural clinic announcement sentence
    const text = `Attention please. Patient, ${patientName}, please proceed to Consultation Room 1.`;
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to locate a high-quality or preferred English voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(
      (v) =>
        v.lang.startsWith("en-") &&
        (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Samantha") || v.name.includes("Premium") || v.name.includes("Microsoft"))
    ) || voices.find((v) => v.lang.startsWith("en")) || voices[0];
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    utterance.rate = 0.92;   // Slightly relaxed, natural announcement speed
    utterance.pitch = 1.02;  // High clarity warm pitch
    utterance.volume = 1.0;

    // Speak with a minor delay so it doesn't overlap the beginning of the pager chime
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 450);
  } else {
    console.warn("SpeechSynthesis not supported in this user environment.");
  }
}
