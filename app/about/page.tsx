import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Adopt Me Guide — an independent strategy resource for Adopt Me players, unaffiliated with Roblox Corporation.",
};

export default function AboutPage() {
  return (
    <div className="wrap">
      <div className="sec">
        <h2>About Adopt Me Guide</h2>
        <p>
          Adopt Me Guide is an independent, community-driven resource for Adopt Me players. We provide strategy guides on pet care, safe trading, and the fastest ways to earn Bucks. Our goal is to help both new and experienced players make informed decisions without requiring login or registration.
        </p>
        <p>
          All content is based on community experience, in-game testing, and publicly available information. We update our guides regularly to reflect game updates and seasonal events.
        </p>
        <p>
          <strong>Important:</strong> Adopt Me Guide is an independent fan site. We are not affiliated with, endorsed by, or connected to Roblox Corporation, the Adopt Me development team, or any official entity. All trademarks and game content belong to their respective owners.
        </p>
      </div>
    </div>
  );
}
