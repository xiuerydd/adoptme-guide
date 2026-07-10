export default function Home() {
  return (
    <div className="wrap">
      <section className="cover">
        <span className="pill">ROBLOX · PET CARE &amp; SOCIAL</span>
        <h1>Adopt Me Guide</h1>
        <p>How to raise pets, trade without getting ripped off, and earn Bucks fastest — a practical guide from beginners to mid-game.</p>
      </section>

      <div className="stats">
        <div className="stat"><div className="n">Pets</div><div className="l">Common / Rare / Limited / Legendary</div></div>
        <div className="stat"><div className="n">Trading</div><div className="l">Core barter gameplay</div></div>
        <div className="stat"><div className="n">Earning</div><div className="l">Tasks / Events / Business</div></div>
      </div>

      <div className="tag-row">
        <span className="tag">Pet Care</span>
        <span className="tag">Trading</span>
        <span className="tag">Earning</span>
        <span className="tag">Rare Pets</span>
        <span className="tag">Beginners</span>
      </div>

      <div className="sec">
        <h2>What this site covers</h2>
        <p>Adopt Me is the most popular pet-raising game on Roblox. Its core loop is "raise pets → trade → collect rares." Beginners most often stall on "how to earn" and "how to value trades."</p>
        <p>We split common questions into three parts: <strong>Pet Care</strong>, <strong>Trading</strong>, and <strong>Earning</strong>, each with advice you can follow directly.</p>
        <div className="callout"><strong>Note:</strong> The game updates over time. Stats and mechanics follow the in-game version. This site gives a framework, not a guarantee of being always up to date.</div>
      </div>
    </div>
  );
}
