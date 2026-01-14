import { AlarmSoundKey } from "../types";

const getContext = () => {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    return AudioContext ? new AudioContext() : null;
};

export const playTick = (volume: number) => {
    try {
        const ctx = getContext();
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        // Short high tick for last seconds
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

        gain.gain.setValueAtTime(volume / 100, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
        console.error("Tick play failed", e);
    }
};

export const playAlarm = (type: AlarmSoundKey, volume: number) => {
    try {
        const ctx = getContext();
        if (!ctx) return;

        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);
        
        const vol = volume / 100;

        if (type === 'bell') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(300, t);
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(vol, t + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 2);
            osc.start(t);
            osc.stop(t + 2);
        } else if (type === 'wood') {
             osc.type = 'sine';
             osc.frequency.setValueAtTime(600, t);
             gain.gain.setValueAtTime(vol, t);
             gain.gain.exponentialRampToValueAtTime(0.01, t + 0.15);
             osc.start(t);
             osc.stop(t + 0.15);
             
             // Double tap
             const osc2 = ctx.createOscillator();
             const gain2 = ctx.createGain();
             osc2.connect(gain2);
             gain2.connect(ctx.destination);
             osc2.frequency.setValueAtTime(800, t + 0.2);
             gain2.gain.setValueAtTime(vol, t + 0.2);
             gain2.gain.exponentialRampToValueAtTime(0.01, t + 0.35);
             osc2.start(t + 0.2);
             osc2.stop(t + 0.35);

        } else {
            // Digital (Default)
            osc.type = 'square';
            osc.frequency.setValueAtTime(440, t);
            osc.frequency.setValueAtTime(880, t + 0.1);
            osc.frequency.setValueAtTime(440, t + 0.2);
            
            gain.gain.setValueAtTime(vol * 0.1, t);
            gain.gain.linearRampToValueAtTime(vol * 0.1, t + 0.3);
            gain.gain.linearRampToValueAtTime(0, t + 0.31);
            
            osc.start(t);
            osc.stop(t + 0.4);
            
            // Repeat a few times for digital feel logic would go here, 
            // but for simplicity we keep it as one "beep-beep"
        }

    } catch (e) {
        console.error("Alarm play failed", e);
    }
};