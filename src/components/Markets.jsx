import React from 'react';

/*
  .globe-stage is the 100% wide, 460px tall canvas.
  The sphere is centered (top:50% left:50%).
  Sphere = 260px diameter → radius 130px.
  Centre of stage ≈ left:50%.  Pins use translate(-50%,-50%) to self-centre.

  Pin placement (% of stage height/width) — tuned to sit just outside sphere:
    Pakistan     — top-left of sphere
    South Africa — top-right
    UAE          — left of sphere
    Belgium      — centre (on sphere, pin sits in front)
    India        — right of sphere
*/
const markets = [
  { code: 'pk', name: 'Pakistan',     top: '15%', left: '32%' },
  { code: 'za', name: 'South Africa', top: '15%', left: '72%' },
  { code: 'ae', name: 'UAE',          top: '50%', left: '14%' },
  { code: 'be', name: 'Belgium',      top: '55%', left: '50%' },
  { code: 'in', name: 'India',        top: '50%', left: '86%' },
];

export default function Markets() {
  return (
    <section className="globe-section">
      {/* subtle dot-grid watermark */}
      <div className="globe-map-bg" aria-hidden="true" />

      <div className="globe-inner">

        {/* ══ LEFT: heading & CTA ══ */}
        <div className="globe-text">

          <div className="globe-eyebrow">
            <span>GLOBAL EXPORT MARKETS</span>
            <span className="eyebrow-line" aria-hidden="true" />
          </div>

          <h2 className="globe-heading">
            From Belgium
            <em className="globe-heading-green">to the World</em>
          </h2>

          <p className="globe-sub">
            High-quality circular textiles, exported from
            Belgium to clients across the globe.
          </p>

          <a href="#/industries" className="globe-cta">
            Explore Our Markets →
          </a>

        </div>

        {/* ══ RIGHT: 3-D globe stage ══ */}
        <div className="globe-stage">

          {/* glow pedestal underneath */}
          <div className="globe-pedestal" aria-hidden="true" />

          {/* ── 3-D sphere ── */}
          <div className="globe-sphere" aria-label="Spinning globe">
            <div className="globe-sphere-inner">

              {/* latitude grid lines */}
              {[12,24,36,48,60,72,84,96,108,120,132,144,156,168].map(t => (
                <div key={t} className="g-lat" style={{ top: (t / 180) * 100 + '%' }} />
              ))}

              {/* longitude grid lines */}
              {[0,30,60,90,120,150].map(d => (
                <div key={d} className="g-lng" style={{ transform: `rotateY(${d}deg)` }} />
              ))}

              {/*
                Continent SVG — doubled width (200%) and scrolled left
                at the same speed as the rotation to fake a rotating surface.
                viewBox is 800×400 (two copies of 400×400 side-by-side).
              */}
              <svg
                className="globe-svg"
                viewBox="0 0 800 400"
                preserveAspectRatio="xMidYMid slice"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* === COPY 1 (left half, x 0–400) === */}
                {/* Europe */}
                <ellipse cx="195" cy="130" rx="30" ry="24" fill="rgba(100,185,70,.65)" />
                {/* Africa */}
                <ellipse cx="200" cy="215" rx="26" ry="44" fill="rgba(90,175,60,.6)" />
                {/* Asia (wide) */}
                <ellipse cx="275" cy="138" rx="58" ry="30" fill="rgba(90,175,60,.6)" />
                {/* Indian sub-continent bump */}
                <ellipse cx="268" cy="178" rx="18" ry="22" fill="rgba(90,175,60,.55)" />
                {/* Americas */}
                <ellipse cx="95"  cy="180" rx="30" ry="58" fill="rgba(90,175,60,.55)" />
                {/* Australia */}
                <ellipse cx="315" cy="258" rx="24" ry="18" fill="rgba(90,175,60,.55)" />

                {/* === COPY 2 (right half, x 400–800 = copy 1 shifted +400) === */}
                <ellipse cx="595" cy="130" rx="30" ry="24" fill="rgba(100,185,70,.65)" />
                <ellipse cx="600" cy="215" rx="26" ry="44" fill="rgba(90,175,60,.6)" />
                <ellipse cx="675" cy="138" rx="58" ry="30" fill="rgba(90,175,60,.6)" />
                <ellipse cx="668" cy="178" rx="18" ry="22" fill="rgba(90,175,60,.55)" />
                <ellipse cx="495" cy="180" rx="30" ry="58" fill="rgba(90,175,60,.55)" />
                <ellipse cx="715" cy="258" rx="24" ry="18" fill="rgba(90,175,60,.55)" />
              </svg>

              {/* specular highlight */}
              <div className="globe-shine" aria-hidden="true" />
            </div>
          </div>

          {/* ── country pin cards ── */}
          {markets.map(({ code, name, top, left }, i) => (
            <div
              key={code}
              className="globe-pin"
              style={{ top, left, animationDelay: `${i * 0.65}s` }}
            >
              <img
                src={`https://flagcdn.com/w80/${code}.png`}
                alt={name}
                className="globe-pin-flag"
                loading="lazy"
                width={36}
                height={24}
              />
              <span>{name}</span>
            </div>
          ))}

        </div>{/* /globe-stage */}
      </div>
    </section>
  );
}
