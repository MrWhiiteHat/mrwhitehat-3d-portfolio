import { isMuted } from '../../utils/audio.js';

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx || audioCtx.state === 'closed') {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Play a high-tech tactical radio squelch / telemetry chirp before voice
 */
export function playTacticalRadioChirp() {
  if (isMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(1760, now);
  osc.frequency.exponentialRampToValueAtTime(2640, now + 0.04);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);

  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.09);
}

/**
 * Cancel and stop any active speech synthesis
 */
export function stopAllSpeech() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }
}

/**
 * Speaks a classified telemetry message using crisp tactical AI voice synthesis
 */
export function speakTacticalMessage(text, onEnd) {
  if (isMuted() || typeof window === 'undefined') {
    onEnd?.();
    return;
  }

  playTacticalRadioChirp();

  if (!window.speechSynthesis) {
    onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.05;
    utterance.pitch = 0.95;
    utterance.volume = 0.9;

    const voices = window.speechSynthesis.getVoices?.() || [];
    // Prioritize natural English female/male tactical AI voice
    const preferredVoice = voices.find(
      (v) =>
        (v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('David') || v.name.includes('Zira') || v.name.includes('Alex')))
    ) || voices.find((v) => v.lang.startsWith('en'));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    onEnd?.();
  }
}

export function speakProtocolBlackIce(onEnd) {
  speakTacticalMessage('Protocol Black Ice engaged. Level 5 clearance confirmed.', onEnd);
}

export function speakVaultAccessGranted(onEnd) {
  speakTacticalMessage('Air-gap blast door decompressed. Welcome to the classified repository, Operative.', onEnd);
}

export function speakZeroDayUnlocked(onEnd) {
  speakTacticalMessage('Zero-day exploit payload buffer decompressed. Proof of concept active.', onEnd);
}

export function speakAITelemetryReady(onEnd) {
  speakTacticalMessage('Autonomous AI pentesting engine online. Telemetry stream synchronized.', onEnd);
}

export function speakFlagCaptured(onEnd) {
  speakTacticalMessage('Root flag extracted. Black Hat Sanctum override authenticated.', onEnd);
}
