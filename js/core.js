const { useState, useEffect, useRef } = React;
const { motion, useReducedMotion, useMotionValue, useSpring, useTransform } = Motion;
const html = htm.bind(React.createElement);

const Icon = ({ d, size = 20 }) => html`<svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d=${d}/></svg>`;
const GH = "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.5 6.4 7a3.4 3.4 0 0 0-1 2.6V22";
const MAIL = "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm18 2-10 7L2 6";

const Snd = { on: true, ctx: null, play() {
  if (!this.on) return;
  try {
    const c = this.ctx || (this.ctx = new (window.AudioContext || window.webkitAudioContext)());
    if (c.state === 'suspended') c.resume();
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.type = 'sine'; o.frequency.setValueAtTime(480, t); o.frequency.exponentialRampToValueAtTime(1000, t + 0.08);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.2);
  } catch (e) {}
} };
const VOL = 'M11 5 6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14', MUTE = 'M11 5 6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6';
const liquid = { background: 'linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.03))', backdropFilter: 'blur(18px) saturate(1.6)', WebkitBackdropFilter: 'blur(18px) saturate(1.6)', border: '1px solid rgba(255,255,255,.18)', boxShadow: 'inset 0 1px 1px rgba(255,255,255,.35), inset 0 -10px 18px rgba(120,150,255,.08), 0 12px 40px rgba(0,0,0,.5)' };
