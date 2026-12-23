import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useReducer, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Check, ChevronRight, LockKeyhole, Pause, Play, RotateCcw, ShieldCheck, Sparkles, Terminal, Volume2, VolumeX, X } from "lucide-react";
import { birthdayConfig } from "../birthday.config";
import { KavyaPortrait } from "../components/KavyaPortrait";
import { birthdayFlow } from "../lib/birthday-flow";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: `Happy Birthday, ${birthdayConfig.recipient} — From Roll No. 20` },
    { name: "description", content: `A heartfelt birthday surprise for ${birthdayConfig.recipient}, Roll No. 19, from her college best friend, Roll No. 20.` },
    { property: "og:title", content: `Happy Birthday, ${birthdayConfig.recipient} — From Roll No. 20` },
    { property: "og:description", content: `A little mystery, a heartfelt letter, and a birthday celebration made especially for ${birthdayConfig.recipient}.` },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: BirthdayExperience,
});

const bootLines = [
  `Initializing a birthday surprise for ${birthdayConfig.recipient}...`,
  "Encrypting a letter from Roll No. 20...",
  "Packing college memories and birthday wishes...",
  `Your surprise is ready, ${birthdayConfig.recipient}.`,
];
const binaryRows = Array.from({ length: 19 }, (_, row) => Array.from({ length: 44 }, (_, col) => ((row * 7 + col * 13 + row * col) % 5 < 2 ? "1" : "0")).join(" "));
const letterParagraphs = birthdayConfig.message.split("\n\n");
const emphasisPattern = /(I'll always be your well-wisher|I'm going to miss you)/g;

function emphasizeFriendship(text: string): ReactNode {
  return text.split(emphasisPattern).map((part, index) =>
    part === "I'll always be your well-wisher" || part === "I'm going to miss you"
      ? <strong className="letter-highlight" key={`${part}-${index}`}>{part}</strong>
      : <span key={`${part}-${index}`}>{part}</span>,
  );
}

function BirthdayExperience() {
  const [phase, dispatch] = useReducer(birthdayFlow, "boot");
  const [bootStep, setBootStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [motion, setMotion] = useState(true);
  const [sound, setSound] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [guide, setGuide] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const revealRef = useRef<HTMLHeadingElement>(null);
  const revealed = phase === "revealed";

  useEffect(() => {
    setHydrated(true);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!preference.matches);
    update();
    preference.addEventListener("change", update);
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
  useEffect(() => {
    if (revealed) {
      window.scrollTo(0, 0);
      revealRef.current?.focus({ preventScroll: true });
    }
  }, [revealed]);
  useEffect(() => () => { void audioRef.current?.close(); }, []);

  function chime(enabled = sound) {
    if (!enabled) return;
    try {
      const context = audioRef.current ?? new AudioContext();
      audioRef.current = context;
      void context.resume().then(() => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(440, context.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(660, context.currentTime + .18);
        gain.gain.setValueAtTime(.025, context.currentTime);
        gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .3);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start();
        oscillator.stop(context.currentTime + .3);
      }).catch(() => setSound(false));
    } catch { setSound(false); }
  }

  function restart() {
    setProgress(0);
    setGuide(false);
    dispatch("RESTART");
    window.scrollTo({ top: 0, behavior: motion ? "smooth" : "instant" });
  }

  return (
    <div className={`experience ${motion ? "motion-on" : "motion-off"} ${revealed ? "is-revealed" : "is-locked"}`}>
      {!revealed && <>
        <div className="matrix-rain" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <span key={i} style={{ "--column": i, "--delay": `${-(i * 1.7)}s`, "--duration": `${12 + i % 7}s` } as CSSProperties}>{binaryRows[i % 19]?.replaceAll(" ", "\n")}</span>)}</div>
        <div className="ambient-grid" aria-hidden="true" />
      </>}
      <header className="site-header" inert={phase === "boot"}>
        <a className="brand" href="#top" aria-label="PROJECT BIRTHDAY.exe home"><span className="brand-icon"><Terminal size={20} /></span><span>PROJECT BIRTHDAY<span className="brand-extension">.exe</span></span></a>
        <div className="header-right">
          <span className="connection"><i />{revealed ? "FOR KAVYA, FROM ROLL NO. 20" : "A SURPRISE FROM ROLL NO. 20"}</span>
          <button className="icon-button" onClick={() => { setSound(!sound); chime(!sound); }} aria-label={sound ? "Turn sound off" : "Turn sound on"} aria-pressed={sound}>{sound ? <Volume2 size={17} /> : <VolumeX size={17} />}</button>
          <button className="icon-button" onClick={() => setMotion(!motion)} aria-label={motion ? "Pause visual effects" : "Enable visual effects"} aria-pressed={!motion}>{motion ? <Pause size={16} /> : <Play size={16} />}</button>
        </div>
      </header>

      <main id="top" inert={phase === "boot"}>
        {!revealed ? <section className="mission" aria-labelledby="mission-title">
          <div className="mission-meta"><span><i /> FROM ROLL NO. 20 TO ROLL NO. 19</span><span>PROTOCOL: FRIENDSHIP / v.4.0</span></div>
          <div className="intro">
            <div className="eyebrow"><span className="tiny-square" /> A SURPRISE FOR MY COLLEGE BEST FRIEND.</div>
            <h1 id="mission-title">For <span className="title-green">Kavya.</span><br /><span className="title-outline">With</span> <span className="title-green">friendship.</span></h1>
            <p>Roll No. 20 has something to say to Roll No. 19.<br className="desktop-break" /> A few college memories, a heartfelt letter, and one very special birthday wish.</p>
          </div>
          <div className="terminal-frame">
            <div className="terminal-bar"><div className="terminal-file"><span className="window-dots"><i /><i /><i /></span><span>kavya_birthday_surprise.exe</span></div><span className="terminal-status">SURPRISE SEALED <LockKeyhole size={12} /></span></div>
            <div className={`terminal-body ${phase === "decrypting" ? "decrypting" : ""}`}>
              <div className="terminal-corner top-left">TO: KAVYA / ROLL NO. 19</div><div className="terminal-corner top-right">{phase === "decrypting" ? `${progress}%` : "FROM: ROLL NO. 20"}</div>
              <div className="code-art" aria-hidden="true"><div className="orb-rings" /><pre>{binaryRows.join("\n")}</pre><div className="lock-core"><LockKeyhole size={29} strokeWidth={1.3} /></div>{phase === "decrypting" && <div className="pixel-dissolve">{Array.from({ length: 80 }, (_, i) => <i key={i} style={{ "--pixel-delay": `${(i * 37 % 1000)}ms` } as CSSProperties} />)}</div>}</div>
              <div className="terminal-copy">
                <div className="terminal-prompt"><span>roll20@birthday</span><span>:~$</span> {phase === "decrypting" ? "opening kavya's birthday letter..." : "a surprise made especially for kavya"}<i className="cursor" /></div>
                <h2>{phase === "decrypting" ? "Unwrapping your birthday surprise." : "This one is for you, Kavya."}</h2>
                <p>{phase === "decrypting" ? "Turning a little code into a heartfelt birthday wish." : "Your college best friend made this to celebrate you. Ready to open it?"}</p>
                <button className="decrypt-button" disabled={phase !== "locked"} onClick={() => { chime(); setProgress(0); dispatch("DECRYPT"); }}><LockKeyhole size={16} />{phase === "decrypting" ? `OPENING… ${progress}%` : "OPEN YOUR BIRTHDAY SURPRISE"}<ChevronRight size={18} /></button>
                <span className="safe-note"><ShieldCheck size={12} /> MADE WITH FRIENDSHIP. MEANT FOR YOU.</span>
              </div>
              <div className="terminal-bottom"><span>PAYLOAD: A LETTER FROM ROLL NO. 20</span><span>STATUS: {phase === "decrypting" ? "UNWRAPPING YOUR SURPRISE" : "READY FOR KAVYA"}</span></div>
              {phase === "decrypting" && <div className="decrypt-progress" style={{ width: `${progress}%` }} />}
            </div>
          </div>
          <div className="sequence-strip" aria-label="Surprise progress">{["INITIALIZE", "UNWRAP", "READ", "CELEBRATE"].map((label, i) => <div key={label} className={(i === 0 || i === 1 && phase !== "boot" || i >= 2 && revealed) ? "step active" : "step"}><span>{i < 1 || revealed ? <Check size={12} /> : `0${i + 1}`}</span><span>{label}</span>{i < 3 && <div className="step-line" />}</div>)}</div>
          <div className="mission-footer"><span>FROM YOUR COLLEGE BEST FRIEND. MADE TO CELEBRATE YOU.</span><span><Sparkles size={12} /> FOR KAVYA</span></div>
        </section> : <div className="warm-page">
          <section className="warm-hero" aria-labelledby="birthday-title">
            <div className="celebration-particles" aria-hidden="true">{Array.from({ length: 20 }, (_, i) => <i key={i} style={{ left: `${i * 43 % 100}%`, top: `${i * 37 % 100}%`, animationDelay: `${-i * .4}s` }} />)}</div>
            <div className="warm-hero-copy">
              <div className="warm-eyebrow"><span /> FROM ROLL NO. 20 TO ROLL NO. 19</div>
              <h1 id="birthday-title" ref={revealRef} tabIndex={-1}>Happy birthday,<br /><em>{birthdayConfig.recipient}.</em></h1>
              <p>For my college best friend, with gratitude for all the conversations, laughter, and little moments that made these years special.</p>
              <div className="roll-number-mark" aria-label="Roll number 19 and roll number 20"><span>19</span><i /><small> side by side, always friends </small><i /><span>20</span></div>
              <a href="#birthday-letter" className="letter-link">There’s a letter for you <ArrowDown size={16} /></a>
            </div>
            <KavyaPortrait photoSrc={birthdayConfig.photoSrc} recipient={birthdayConfig.recipient} />
          </section>

          <section className="letter-section" id="birthday-letter" aria-labelledby="letter-heading">
            <div className="letter-section-heading">
              <span className="warm-eyebrow">A LETTER FROM YOUR ROLL NO. 20</span>
              <h2 id="letter-heading">Some things I want you to know.</h2>
              <p>For everything these college years have meant, and everything I hope lies ahead for you.</p>
            </div>
            <article className="letter-card" aria-label={`Birthday letter to ${birthdayConfig.recipient} from Roll No. 20`}>
              <div className="letter-card-meta"><span>TO KAVYA · ROLL NO. 19</span><Sparkles size={17} aria-hidden="true" /><span>FROM ROLL NO. 20</span></div>
              <p className="letter-opening">{birthdayConfig.openingLine}</p>
              <div className="letter-body">{letterParagraphs.map((paragraph, index) => <p key={index} className={index === 0 || index === letterParagraphs.length - 1 ? "letter-greeting" : ""}>{emphasizeFriendship(paragraph)}</p>)}</div>
              <div className="letter-signature"><span>With friendship, always</span><strong>— {birthdayConfig.signOff}</strong></div>
            </article>
          </section>

          <section className="closing-note" aria-label="Closing birthday wish">
            <Sparkles size={25} strokeWidth={1.2} aria-hidden="true" />
            <p>Here’s to you, Kavya — today and always.</p>
            <span>KEEP SMILING. KEEP SHINING.</span>
            <button className="replay-button" onClick={restart}><RotateCcw size={15} /> Replay the surprise</button>
          </section>
        </div>}
      </main>

      <footer className="site-footer" inert={phase === "boot"}><span>PROJECT BIRTHDAY.exe <span className="footer-muted">MADE BY ROLL NO. 20, FOR KAVYA</span></span><button onClick={() => setGuide(!guide)} aria-expanded={guide} aria-controls="personalization-guide">Sender: add Kavya’s real photo <ArrowUpRight size={12} /></button></footer>
      {guide && <section className="personalization-guide" id="personalization-guide"><div><h2>Add the real portrait for Kavya.</h2><button className="icon-button" onClick={() => setGuide(false)} aria-label="Close photo instructions"><X size={18} /></button></div><p><strong>Photo:</strong> Add Kavya’s real portrait as <code>public/kavya.jpg</code>, then set <code>photoSrc</code> to <code>"/kavya.jpg"</code> in <code>src/birthday.config.ts</code>. No generated or stock substitute has been used.</p><p><strong>Letter:</strong> Her birthday message, opening line, and your Roll No. 20 signature are in the same settings file. Full instructions are in <code>PERSONALIZE.md</code>.</p><p>Publish or update the site yourself when everything looks right, then send the link to Kavya.</p></section>}

      {phase === "boot" && <div className="boot-overlay" role="region" aria-label="Birthday surprise initialization"><div className="boot-shell"><Terminal size={30} /><div className="eyebrow">PROJECT BIRTHDAY.exe</div><h2>A surprise for Kavya.<br />From Roll No. 20.</h2><div className="boot-log" aria-live="polite">{bootLines.slice(0, bootStep).map(line => <p key={line}><span>✓</span> {line}</p>)}<span className="cursor" /></div><div className="boot-track"><i style={{ width: `${bootStep / bootLines.length * 100}%` }} /></div>{hydrated && <button className="skip-button" onClick={() => dispatch("BOOT_COMPLETE")}>Skip initialization <ChevronRight size={13} /></button>}</div><div className="boot-binary" aria-hidden="true">{binaryRows.slice(0, 6).join("\n")}</div></div>}
      <div className="sr-only" aria-live="polite">{phase === "locked" ? `Initialization complete. Roll No. 20’s surprise for ${birthdayConfig.recipient} is ready to open.` : phase === "decrypting" ? "Opening Kavya’s birthday surprise from Roll No. 20." : revealed ? "Kavya’s surprise is open. Her portrait area and birthday letter from Roll No. 20 are ready." : "Preparing Kavya’s birthday surprise from Roll No. 20."}</div>
    </div>
  );
}
