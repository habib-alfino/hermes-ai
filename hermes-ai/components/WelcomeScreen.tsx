"use client";

import React from "react";
import { FwinoboxLogo } from "./Icons";

export function WelcomeScreen() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-3xl mx-auto my-auto animate-in fade-in duration-500">
      {/* Fwinobox AI Icon Badge */}
      <div className="relative mb-5 group">
        <div className="absolute -inset-1 rounded-2xl bg-white/5 opacity-50 blur-xl group-hover:opacity-80 transition duration-1000" />
        <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-700 shadow-2xl">
          <FwinoboxLogo className="w-10 h-10 text-white" />
        </div>
      </div>

      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
        How can <span className="text-white underline decoration-zinc-600 underline-offset-4">Fwinobox AI</span> assist you?
      </h1>
      <p className="text-sm text-zinc-400 max-w-lg leading-relaxed">
        Universal AI assistant powered by your Obsidian Knowledge Vault & Live Web Absorption. Ask in any language (Bahasa Indonesia, English, 日本語, etc.).
      </p>
    </div>
  );
}

