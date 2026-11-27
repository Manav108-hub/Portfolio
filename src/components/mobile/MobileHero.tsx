/* Header. Not part of the mobile Figma frame: a portrait take on the desktop first
   screen (card, name notch, wordmark and desk illustration) using the same artwork. */
export default function MobileHero() {
  return (
    <header className="m-hero">
      <h1 className="sr">Manav R. Adwani</h1>
      <div className="m-hcard">
        <div className="m-hpanel">
          {/* eslint-disable @next/next/no-img-element */}
          <div className="m-notch" aria-hidden="true">
            <div className="shape">
              <img src="/assets/subtract-1.svg" alt="" />
              <i />
              <img className="turn" src="/assets/subtract-2.svg" alt="" />
            </div>
            <div className="label">
              <i />
              <span>MANAV R.<br />ADWANI</span>
              <i />
            </div>
          </div>
          <img className="m-hword" src="/assets/manav-wordmark.svg" alt="" />
          <img className="m-hphoto" src="/assets/manav-desk.png" alt="Developer at a desk with two monitors" />
        </div>
      </div>
    </header>
  );
}
