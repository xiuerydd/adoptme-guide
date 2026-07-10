import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Adopt Me Trading Guide — How to Trade Pets Safely",
  description: "Learn how to trade in Adopt Me. Pet values, trading etiquette, reading demand, and every common scam you must avoid.",
};

export default function TradingPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-primary mb-6">Adopt Me Trading Guide</h1>
      <p className="text-secondary mb-4">
        Trading is the core social loop in Adopt Me. Knowing how to value pets separates players who build up from players who lose their best stuff in a bad deal. Let's talk valuation, reading the market, etiquette, and the scams you need to spot.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">How You Should Value Pets</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Rarity</strong>: Legendary &gt; Limited &gt; Ultra-Rare &gt; Rare &gt; Common. That's the baseline, not the price tag</li>
        <li><strong>Demand</strong>: popular pets go above their rarity; unpopular ones go at a discount</li>
        <li><strong>Age</strong>: Full Grown pets are worth more — you're selling a skipped grind</li>
        <li><strong>Neon / Mega Neon status</strong>: each fusion level multiplies value way beyond the parts</li>
        <li><strong>Event exclusivity</strong>: retired pets that can't be hatched anymore hold value because supply's frozen</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Reading the Market</h2>
      <p className="text-secondary mb-4">
        Values shift all the time. A pet that was hot last month might be "losing value" today because a shinier new pet stole the spotlight. Before any big trade, check recent trades in your server or on trading Discords. If multiple people want your pet, you've got leverage — ask for a small overpay. If you're chasing a pet, expect to pay above the baseline.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Trading Etiquette — Don't Be That Player</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>Use the in-game trade window. Always. Nothing else</li>
        <li>Check both sides before hitting accept — read the window, not the chat</li>
        <li>Don't butt into someone else's negotiation</li>
        <li>Block and report anyone who harasses you for declining</li>
        <li>Screenshot every trade and keep it until the deal's done</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">When to Walk Away</h2>
      <p className="text-secondary mb-4">
        The most important trading skill is knowing when to say no. If you feel rushed, pressured, or unsure about a pet's value — step back. There'll always be another trade tomorrow. Walking away protects your collection. Accepting a bad deal because you felt awkward can cost you a pet you spent weeks raising.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Scams You'll See Over and Over</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>"Trust trade" — they want you to hand over a pet first "as trust," then they're gone</li>
        <li>Fake screenshots — edited images "proving" they sent something that was never in the window</li>
        <li>Third-party "valuation" sites — they steal your login</li>
        <li>Last-second switcheroo — they change their offer right before you accept. Always double-check</li>
      </ul>

      <p className="text-secondary">
        Know your pet values: <Link href="/pets-value" className="text-primary hover:underline">Pet Values Guide</Link>. Want to earn more pets? <Link href="/pets" className="text-primary hover:underline">Pets Guide</Link>. Grab <Link href="https://codes.robloxguides.xyz" className="text-primary hover:underline">active Adopt Me codes</Link> for free items.
      </p>
    </div>
  );
}
