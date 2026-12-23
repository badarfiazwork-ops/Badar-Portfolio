"use client";

import { useState, type CSSProperties } from "react";
import { Phone } from "./Phone";

/** `top` and `height` are regions of the home screenshot, in percent of its height. */
const layers = [
  { top: 9.5, height: 8, path: "Activity, queue, FCM", title: "Push notifications", body: "Triggered by user activity and sent through Firebase Cloud Messaging." },
  { top: 25.5, height: 25, path: "Admin panel sets size, style, placement", title: "Ad banners", body: "Size, styling and placement are controlled by admins." },
  { top: 60, height: 29, path: "Shared components, cached data", title: "Reusable components", body: "Shared across screens, with caching to keep them responsive." },
];

/** A real app screen with a draggable divider showing the system behind it. */
export function XrayPhone() {
  const [cut, setCut] = useState(52);

  return (
    <div className="xray">
      <div className="xray-stage" style={{ "--cut": `${cut}%` } as CSSProperties}>
        <Phone
          id="home"
          height={1752}
          alt="Tameer.ai home screen with search, promotional banners and a list of top profiles and stores"
          sizes="(max-width: 760px) 70vw, 340px"
          priority
        >
          <div className="xray-behind" aria-hidden="true">
            {layers.map((l) => (
              <span key={l.title} style={{ top: `${l.top}%`, height: `${l.height}%` }}><i>{l.title}</i><b>{l.path}</b></span>
            ))}
          </div>
        </Phone>
        <input
          type="range"
          min={0}
          max={100}
          value={cut}
          onChange={(e) => setCut(Number(e.target.value))}
          aria-label="Divider between the screen and the system behind it"
          aria-valuetext={`${100 - cut}% showing behind the screen`}
        />
      </div>
      <div className="xray-switch">
        <button type="button" aria-pressed={cut === 100} onClick={() => setCut(100)}>The screen</button>
        <button type="button" aria-pressed={cut === 0} onClick={() => setCut(0)}>Behind it</button>
      </div>
      <dl className="xray-notes">
        {layers.map((l) => (
          <div key={l.title}>
            <dt>{l.title}</dt>
            <dd>{l.body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
