import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row justify-between gap-4 text-sm text-ink/60">
        <p className="font-mono text-xs uppercase tracking-widest">
          Foundry Goods &mdash; Demo store, MERN stack
        </p>
        <p>Built with React, Tailwind, Express &amp; MongoDB</p>
      </div>
    </footer>
  );
}
