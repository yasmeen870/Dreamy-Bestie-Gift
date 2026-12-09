import { useState } from "react";
import "./analog-bestie.css";

const noResponses = [
  "Are you quite sure?",
  "That feels like a clerical error.",
  "I think you meant the other one.",
  "Your bestie is making a note of this.",
  "Last call, darling.",
];

function FriendshipMedallion() {
  return (
    <svg className="ab-medallion" viewBox="0 0 240 240" role="img" aria-label="A little friendship keepsake">
      <circle cx="120" cy="120" r="105" fill="#f1dfc5" />
      <circle cx="120" cy="120" r="94" fill="none" stroke="#ad5944" strokeWidth="1.5" strokeDasharray="2 5" />
      <circle cx="120" cy="120" r="82" fill="#e7b799" />
      <path d="M120 49c-7 18-23 27-42 31 14 14 17 31 13 51 19-7 37-3 54 10 1-21 10-36 29-48-20-7-32-20-36-41-6 13-12 20-18 21Z" fill="#ce6c50" opacity=".84" />
      <path d="M120 68c-9 18-24 32-45 42 22 6 37 18 45 38 9-20 24-32 45-38-21-10-36-24-45-42Z" fill="#f3d4ad" />
      <circle cx="120" cy="120" r="12" fill="#71423d" />
      <path d="M120 133c-13 16-28 29-48 38 18 3 34 1 48-9 14 10 30 12 48 9-20-9-35-22-48-38Z" fill="#8e4f44" />
      <path d="M43 119c-9-3-15-9-18-19 11 1 18 7 21 16m151 3c9-3 15-9 18-19-11 1-18 7-21 16" fill="none" stroke="#71423d" strokeWidth="2" strokeLinecap="round" />
      <path d="M78 178c12 12 27 18 42 18s30-6 42-18" fill="none" stroke="#71423d" strokeWidth="2" strokeLinecap="round" />
      <circle cx="75" cy="104" r="2.4" fill="#71423d" /><circle cx="165" cy="104" r="2.4" fill="#71423d" />
      <path d="m53 65 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm136 3 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#f7ead8" />
      <text x="120" y="225" textAnchor="middle" fontSize="7" letterSpacing="2.5" fill="#71423d" fontFamily="monospace">KEEP THIS ONE CLOSE</text>
    </svg>
  );
}

export default function AnalogBestie() {
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const title = accepted
    ? "I knew it. Of course."
    : noCount > 0
      ? noResponses[Math.min(noCount - 1, noResponses.length - 1)]
      : "Are we best friends?";

  return (
    <main className="ab-scene">
      <div className="ab-paper-grain" aria-hidden="true" />
      <header className="ab-topbar">
        <a className="ab-brand" href="#top" aria-label="Bestie, a little keepsake">
          <span className="ab-monogram">B.</span>
          <span>THE BESTIE EDITION <i>·</i> No. 01</span>
        </a>
        <span className="ab-top-note">MADE FOR MY FAVORITE PERSON</span>
      </header>

      <div className="ab-progress" aria-label={`Keepsake ${accepted ? "complete" : "page one of four"}`}>
        <span className={accepted ? "ab-progress-fill is-complete" : "ab-progress-fill"} />
      </div>

      <section className="ab-content" id="top">
        <div className="ab-copy">
          <div className="ab-kicker"><span className="ab-kicker-rule" /> A VERY IMPORTANT QUESTION <span className="ab-kicker-rule" /></div>
          <p className="ab-overline">DEAR BESTIE,</p>
          <h1>{title}</h1>
          <p className="ab-lede">
            {accepted
              ? "Excellent. I’ve filed this under the good things that are simply, wonderfully true."
              : "I made a little something just for you. But first, I need this on the record."}
          </p>
          <div className="ab-actions">
            {accepted ? (
              <button className="ab-button ab-button-primary" onClick={() => { setAccepted(false); setNoCount(0); }}>
                Read that again <span aria-hidden="true">↺</span>
              </button>
            ) : (
              <>
                <button
                  className="ab-button ab-button-primary"
                  style={{ transform: `scale(${Math.min(1 + noCount * 0.065, 1.28)})` }}
                  onClick={() => setAccepted(true)}
                >
                  YES, OBVIOUSLY <span aria-hidden="true">↗</span>
                </button>
                {noCount < 5 && (
                  <button className="ab-button ab-button-quiet" onClick={() => setNoCount((count) => count + 1)}>
                    No
                  </button>
                )}
              </>
            )}
          </div>
          <p className="ab-footnote" aria-live="polite">
            {accepted ? "A friendship of excellent taste, officially confirmed." : noCount ? "P.S. I’m leaving the good answer right here." : "Choose wisely; this page has a very strong opinion."}
          </p>
          <div className="ab-postmark" aria-hidden="true">
            <span>ALWAYS</span><b>♥</b><span>IN YOUR CORNER</span>
          </div>
        </div>

        <div className="ab-art-column">
          <div className="ab-art-frame">
            <span className="ab-frame-index">FIG. 01</span>
            <FriendshipMedallion />
            <span className="ab-frame-caption">A small token for a very big deal.</span>
          </div>
          <span className="ab-side-note">KEPT WITH CARE · SENT WITH LOVE</span>
        </div>
      </section>

      <footer className="ab-footer">
        <span>AN ORIGINAL LITTLE KEEPSAKE</span>
        <span className="ab-footer-center">✳ &nbsp; BEST FRIENDS, BY CHOICE &nbsp; ✳</span>
        <span>PAGE {accepted ? "01 / 04 · FILED" : "01 / 04"}</span>
      </footer>
    </main>
  );
}
