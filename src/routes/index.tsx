import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useReducer, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Check, ChevronRight, FileVideo, Heart, LockKeyhole, Pause, Play, RotateCcw, ShieldCheck, Terminal, Volume2, VolumeX, X } from "lucide-react";
import { birthdayConfig } from "../birthday.config";
import { birthdayFlow } from "../lib/birthday-flow";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "PROJECT BIRTHDAY.exe — A surprise is waiting" },
    { name: "description", content: "An encrypted transmission. A little mystery. A birthday surprise made just for you." },
    { property: "og:title", content: "PROJECT BIRTHDAY.exe — A surprise is waiting" },
    { property: "og:description", content: "Some things are worth decrypting. Your birthday transmission awaits." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: BirthdayExperience,
});

const bootLines = ["Initializing birthday protocol...", "Establishing a secure connection...", "Locating a very special human...", "Encrypted transmission received."];
const binaryRows = Array.from({ length: 19 }, (_, row) => Array.from({ length: 44 }, (_, col) => ((row * 7 + col * 13 + row * col) % 5 < 2 ? "1" : "0")).join(" "));

function BirthdayExperience() {
  const [phase, dispatch] = useReducer(birthdayFlow, "boot");
  const [bootStep, setBootStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [motion, setMotion] = useState(true);
  const [sound, setSound] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [localVideo, setLocalVideo] = useState("");
  const [videoError, setVideoError] = useState(false);
  const [fileError, setFileError] = useState("");
  const [guide, setGuide] = useState(false);
  const [playing, setPlaying] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const revealRef = useRef<HTMLHeadingElement>(null);
  const src = localVideo || birthdayConfig.videoSrc;
  const revealed = phase === "revealed";

  useEffect(() => {
    setHydrated(true);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!preference.matches);
    update(); preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (phase !== "boot") return;
    if (!motion) { dispatch("BOOT_COMPLETE"); return; }
    const interval = window.setInterval(() => setBootStep(step => Math.min(step + 1, bootLines.length)), 410);
    const timer = window.setTimeout(() => dispatch("BOOT_COMPLETE"), 2100);
    return () => { clearInterval(interval); clearTimeout(timer); };
  }, [phase, motion]);
  useEffect(() => {
    if (phase !== "decrypting") return;
    if (!motion) { setProgress(100); dispatch("REVEAL"); return; }
    const interval = window.setInterval(() => setProgress(value => Math.min(100, value + 5)), 100);
    const timer = window.setTimeout(() => dispatch("REVEAL"), 2300);
    return () => { clearInterval(interval); clearTimeout(timer); };
  }, [phase, motion]);
  useEffect(() => { if (revealed) revealRef.current?.focus({ preventScroll: true }); }, [revealed]);
  useEffect(() => () => { if (localVideo) URL.revokeObjectURL(localVideo); }, [localVideo]);
  useEffect(() => () => { void audioRef.current?.close(); }, []);

  function chime(enabled = sound) {
    if (!enabled) return;
    try {
      const context = audioRef.current ?? new AudioContext();
      audioRef.current = context;
      void context.resume().then(() => {
        const oscillator = context.createOscillator(); const gain = context.createGain();
        oscillator.type = "sine"; oscillator.frequency.setValueAtTime(440, context.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(880, context.currentTime + .18);
        gain.gain.setValueAtTime(.025, context.currentTime); gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .3);
        oscillator.connect(gain); gain.connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + .3);
      }).catch(() => setSound(false));
    } catch { setSound(false); }
  }
  function restart() { videoRef.current?.pause(); setPlaying(false); setProgress(0); dispatch("RESTART"); window.scrollTo({ top: 0, behavior: motion ? "smooth" : "instant" }); }

  return (
    <div className={`experience ${motion ? "motion-on" : "motion-off"}`}>
      <div className="matrix-rain" aria-hidden="true">{Array.from({length: 22}, (_, i) => <span key={i} style={{ "--column": i, "--delay": `${-(i * 1.7)}s`, "--duration": `${12 + i % 7}s` } as CSSProperties}>{binaryRows[i % 19]?.replaceAll(" ", "\n")}</span>)}</div>
      <div className="ambient-grid" aria-hidden="true" />
      <header className="site-header" inert={phase === "boot"}>
        <a className="brand" href="#top" aria-label="PROJECT BIRTHDAY.exe home"><span className="brand-icon"><Terminal size={20}/></span><span>PROJECT BIRTHDAY<span className="brand-extension">.exe</span></span></a>
        <div className="header-right"><span className="connection"><i/> SECURE CONNECTION</span><button className="icon-button" onClick={() => { setSound(!sound); chime(!sound); }} aria-label={sound ? "Turn sound off" : "Turn sound on"} aria-pressed={sound}>{sound ? <Volume2 size={17}/> : <VolumeX size={17}/>}</button><button className="icon-button" onClick={() => setMotion(!motion)} aria-label={motion ? "Pause visual effects" : "Enable visual effects"} aria-pressed={!motion}>{motion ? <Pause size={16}/> : <Play size={16}/>}</button></div>
      </header>

      <main id="top" inert={phase === "boot"}>
        <section className="mission" aria-labelledby="mission-title">
          <div className="mission-meta"><span><i/> INCOMING TRANSMISSION</span><span>PROTOCOL: BIRTHDAY / v.1.0</span></div>
          <div className="intro">
            <div className="eyebrow"><span className="tiny-square"/> NOT ALL SECRETS ARE MEANT TO STAY HIDDEN.</div>
            <h1 id="mission-title">Something <span className="title-green">special.</span><br/><span className="title-outline">Someone</span> <span className="title-green">you.</span></h1>
            <p>A little mystery. A few lines of code. A whole lot of love.<br className="desktop-break"/> There’s a birthday surprise waiting on the other side.</p>
          </div>
          <div className="terminal-frame">
            <div className="terminal-bar"><div className="terminal-file"><span className="window-dots"><i/><i/><i/></span><span>birthday_protocol.exe</span></div><span className="terminal-status">{revealed ? "DECRYPTED" : "ENCRYPTED"} <LockKeyhole size={12}/></span></div>
            <div className={`terminal-body ${phase === "decrypting" ? "decrypting" : ""}`}>
              {!revealed ? <>
                <div className="terminal-corner top-left">SYS. / 001</div><div className="terminal-corner top-right">{phase === "decrypting" ? `${progress}%` : "256-BIT ENCRYPTION"}</div>
                <div className="code-art" aria-hidden="true"><div className="orb-rings"/><pre>{binaryRows.join("\n")}</pre><div className="lock-core"><LockKeyhole size={29} strokeWidth={1.3}/></div>{phase === "decrypting" && <div className="pixel-dissolve">{Array.from({length: 80}, (_, i) => <i key={i} style={{ "--pixel-delay": `${(i * 37 % 1000)}ms` } as CSSProperties}/>)}</div>}</div>
                <div className="terminal-copy"><div className="terminal-prompt"><span>root@birthday</span><span>:~$</span> {phase === "decrypting" ? "decrypting your surprise..." : "awaiting your curiosity"}<i className="cursor"/></div><h2>{phase === "decrypting" ? "Turning code into something real." : "This transmission is for you."}</h2><p>{phase === "decrypting" ? "Reconstructing memories, one pixel at a time." : "One click. A secret worth discovering."}</p>
                <button className="decrypt-button" disabled={phase !== "locked"} onClick={() => { chime(); setProgress(0); dispatch("DECRYPT"); }}><LockKeyhole size={16}/>{phase === "decrypting" ? `DECRYPTING… ${progress}%` : "DECRYPT THE SURPRISE"}<ChevronRight size={18}/></button>
                <span className="safe-note"><ShieldCheck size={12}/> NO PASSWORD NEEDED. JUST YOU.</span></div>
                <div className="terminal-bottom"><span>PAYLOAD: SOMETHING FROM THE HEART</span><span>STATUS: {phase === "decrypting" ? "RECONSTRUCTING" : "AWAITING DECRYPTION"}</span></div>
                {phase === "decrypting" && <div className="decrypt-progress" style={{width: `${progress}%`}}/>}
              </> : <div className="video-reveal">
                <div className="reveal-label"><Check size={14}/> ACCESS GRANTED. THIS ONE’S FOR YOU.</div>
                <h2 ref={revealRef} tabIndex={-1}>Happy birthday, <span>{birthdayConfig.recipient}.</span></h2>
                {src && !videoError ? <div className="real-video"><video ref={videoRef} src={src} controls playsInline preload="none" onError={() => setVideoError(true)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} aria-label="Your personalized birthday video"/><span className="video-caption">{playing ? "NOW PLAYING" : "YOUR BIRTHDAY TRANSMISSION"} <Heart size={12}/></span></div> : <div className="video-placeholder"><div className="placeholder-orbit" aria-hidden="true"/><FileVideo size={35} strokeWidth={1}/><span className="placeholder-tag">{videoError ? "VIDEO COULD NOT BE PLAYED" : "YOUR VIDEO GOES HERE"}</span><p>{videoError ? "Try another MP4 video, or check the configured file path." : "The real memories are yours to add."}</p><button className="outline-button" onClick={() => fileRef.current?.click()}><Play size={14}/> {videoError ? "Choose another video" : "Preview your video"}<ArrowUpRight size={14}/></button><small>Local preview only · nothing is uploaded</small></div>}
                <input ref={fileRef} type="file" accept="video/*" className="sr-only" aria-label="Choose a birthday video" onChange={event => { const file = event.target.files?.[0]; if (!file) return; if (!file.type.startsWith("video/")) { setFileError("Please choose a video file, such as an MP4."); return; } setFileError(""); setVideoError(false); setLocalVideo(URL.createObjectURL(file)); event.target.value = ""; }}/>
                {fileError && <p role="alert">{fileError}</p>}
                <a href="#birthday-message" className="message-link">There’s one more thing <ArrowDown size={14}/></a>
              </div>}
            </div>
          </div>
          <div className="sequence-strip" aria-label="Surprise progress">{["INITIALIZE", "DECRYPT", "REVEAL", "CELEBRATE"].map((label, i) => <div key={label} className={(i === 0 || i === 1 && phase !== "boot" || i >= 2 && revealed) ? "step active" : "step"}><span>{i < 1 || revealed ? <Check size={12}/> : `0${i+1}`}</span><span>{label}</span>{i < 3 && <div className="step-line"/>}</div>)}</div>
          <div className="mission-footer"><span>BUILT WITH CODE. SENT WITH LOVE.</span><span><Heart size={12}/> A PERSONAL TRANSMISSION</span></div>
        </section>
        {revealed && <section className="birthday-message" id="birthday-message" aria-labelledby="birthday-heading"><div className="celebration-particles" aria-hidden="true">{Array.from({length: 24}, (_, i) => <i key={i} style={{left: `${i * 43 % 100}%`, top: `${i * 37 % 100}%`, animationDelay: `${-i * .4}s`}}/>)}</div><span className="eyebrow">// THE MOST IMPORTANT PART</span><Heart className="message-heart" size={30} strokeWidth={1}/><h2 id="birthday-heading">The world is better<br/>with <em>you</em> in it.</h2><p>{birthdayConfig.message}</p><span className="sign-off">{birthdayConfig.signOff}</span><div className="message-end">END OF TRANSMISSION <span>NOT THE END OF THE ADVENTURE.</span></div><button className="outline-button" onClick={restart}><RotateCcw size={14}/> Replay the surprise</button></section>}
      </main>
      <footer className="site-footer" inert={phase === "boot"}><span>PROJECT BIRTHDAY.exe <span className="footer-muted">© MADE FOR ONE VERY SPECIAL HUMAN</span></span><button onClick={() => setGuide(!guide)} aria-expanded={guide} aria-controls="personalization-guide">Personalize this experience <ArrowUpRight size={12}/></button></footer>
      {guide && <section className="personalization-guide" id="personalization-guide"><div><h2>Make this transmission yours.</h2><button className="icon-button" onClick={() => setGuide(false)} aria-label="Close personalization guide"><X size={18}/></button></div><p><strong>Name & message:</strong> Edit recipient, message, and signOff in <code>src/birthday.config.ts</code>.</p><p><strong>Video:</strong> Add your MP4 as <code>public/birthday.mp4</code>, then set videoSrc to <code>"/birthday.mp4"</code> in the same settings file. Publish or update the site to share it.</p><p>The “Preview your video” button plays a file only on this device, for this visit. It doesn’t upload or save it. Full instructions are in <code>PERSONALIZE.md</code>.</p></section>}
      {phase === "boot" && <div className="boot-overlay" role="region" aria-label="Birthday system initialization"><div className="boot-shell"><Terminal size={30}/><div className="eyebrow">PROJECT BIRTHDAY.exe</div><h2>Good things take<br/>a little decoding.</h2><div className="boot-log" aria-live="polite">{bootLines.slice(0, bootStep).map(line => <p key={line}><span>✓</span> {line}</p>)}<span className="cursor"/></div><div className="boot-track"><i style={{width: `${bootStep / bootLines.length * 100}%`}}/></div>{hydrated && <button className="skip-button" onClick={() => dispatch("BOOT_COMPLETE")}>Skip initialization <ChevronRight size={13}/></button>}</div><div className="boot-binary" aria-hidden="true">{binaryRows.slice(0, 6).join("\n")}</div></div>}
      <div className="sr-only" aria-live="polite">{phase === "locked" ? "Initialization complete. Your surprise is ready to decrypt." : phase === "decrypting" ? "Decrypting your birthday surprise." : revealed ? "Surprise unlocked. Your birthday video and message are ready." : "Initializing birthday system."}</div>
    </div>
  );
}
