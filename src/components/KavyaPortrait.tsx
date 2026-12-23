import { Image as ImageIcon, Sparkles } from "lucide-react";
import { useState } from "react";

interface KavyaPortraitProps {
  photoSrc: string;
  recipient: string;
}

/** Kavya's real portrait only. Add public/kavya.jpg and set photoSrc in birthday.config.ts. */
export function KavyaPortrait({ photoSrc, recipient }: KavyaPortraitProps) {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(photoSrc) && !failed;

  return (
    <figure className="portrait-figure">
      <div className="portrait-frame">
        <span className="portrait-corner portrait-corner-one" aria-hidden="true" />
        <span className="portrait-corner portrait-corner-two" aria-hidden="true" />
        {showPhoto ? (
          <img
            className="kavya-portrait"
            src={photoSrc}
            alt={`Portrait of ${recipient}`}
            width={900}
            height={1125}
            fetchPriority="high"
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="portrait-empty"
            data-testid="kavya-photo-slot"
            role="img"
            aria-label={`Empty portrait photo slot for ${recipient}; her real photo has not been added yet`}
          >
            <span className="portrait-placeholder-icon" aria-hidden="true">
              <ImageIcon size={34} strokeWidth={1.25} />
            </span>
            <span className="portrait-slot-label">{recipient.toUpperCase()}’S PORTRAIT</span>
            <p>This space is waiting for her real photo.</p>
            <small>No substitute photo has been used.</small>
          </div>
        )}
        <span className="portrait-sparkle" aria-hidden="true"><Sparkles size={22} /></span>
      </div>
      <figcaption>
        <span>{recipient} · Roll No. 19</span>
        <span>My college best friend</span>
      </figcaption>
    </figure>
  );
}
