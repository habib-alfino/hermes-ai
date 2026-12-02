"use client";

import React, { useState, useEffect } from "react";
import { useChat } from "@/context/ChatContext";
import {
  MenuIcon,
  PlusIcon,
  ChevronDownIcon,
  SparklesIcon,
} from "./Icons";

const MODELS = [
  {
    id: "cx/gpt-6-luna",
    label: "GPT-6 Luna",
    badge: "OpenAI Codex • Connected",
    desc: "Model Codex yang aktif di Nine Router",
  },
  {
    id: "gemini/gemini-4-hydrogen",
    label: "Gemini 4 Hydrogen",
    badge: "Gemini • Connected",
    desc: "Gemini 4 Hydrogen melalui provider Gemini yang aktif",
  },
  {
    id: "oc/deepseek-v4.1-flash-free",
    label: "DeepSeek V4.1 Flash",
    badge: "9Router • Free",
    desc: "Model Nine Router gratis yang aktif dan cepat",
  },
  {
    id: "oc/mimo-v2.6-flash-free",
    label: "MiMo V2.6 Flash",
    badge: "9Router • Free",
    desc: "Model Nine Router gratis dengan respons cepat",
  },
];

export function ChatHeader() {
  const {
    currentConversation,
    toggleSidebar,
    createNewChat,
    activeModel,
    setActiveModel,
  } = useChat();

  const [isModelDropdownOpen, setIsModelDropdownOpen] = useState(false);
  const [vaultInfo, setVaultInfo] = useState<{ vaultName: string; totalNotes: number } | null>(null);
  const [llmInfo, setLlmInfo] = useState<{ isOnline: boolean; model: string } | null>(null);

  const fetchStatus = () => {
    fetch("/api/obsidian")
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "connected" && data.stats) {
          setVaultInfo({
            vaultName: data.stats.vaultName || "FwinoboxBrain",
            totalNotes: data.stats.totalNotes || 0,
          });
        }
        if (data.llm) {
          setLlmInfo({
            isOnline: Boolean(data.llm.isOnline),
            model: data.llm.model || "qwen2.5-0.5b",
          });
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    fetchStatus();
    // Re-check backend status periodically
    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const selectedModelId = activeModel;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-14 px-4 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/80">
      {/* Left: Mobile hamburger & Model selector */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="md:hidden p-1.5 -ml-1 text-zinc-400 hover:text-white hover:bg-zinc-800/80 rounded-lg transition-colors"
          title="Toggle sidebar"
        >
          <MenuIcon className="w-5 h-5" />
        </button>

        {/* Model Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsModelDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-800/90 border border-zinc-800 text-xs font-medium text-zinc-200 transition-all shadow-sm"
          >
            <SparklesIcon className="w-3.5 h-3.5 text-zinc-300" />
            <span>{MODELS.find((m) => m.id === selectedModelId)?.label || activeModel}</span>
            <ChevronDownIcon
              className={`w-3.5 h-3.5 text-zinc-400 transition-transform ${
                isModelDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isModelDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsModelDropdownOpen(false)}
              />
              <div className="absolute left-0 mt-2 w-80 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-2xl p-1.5 z-50 max-h-[75vh] overflow-y-auto">
                <div className="px-3 py-2 border-b border-zinc-800/60 mb-1">
                  <p className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
                    Pilih Model AI
                  </p>
                </div>
                {MODELS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setActiveModel(m.id);
                      setIsModelDropdownOpen(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl transition-all mb-0.5 ${
                      selectedModelId === m.id
                        ? "bg-zinc-800 border border-zinc-700 text-white"
                        : "hover:bg-zinc-800/60 text-zinc-300 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold truncate">{m.label}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-400 font-medium shrink-0">
                        {m.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-0.5">{m.desc}</p>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Middle: Badges for Obsidian, AI Model Engine & Multilingual (Monochrome Clean) */}
      <div className="flex items-center gap-2">
        {/* Obsidian Brain Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-300">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span>Obsidian Brain<span className="text-white font-semibold">{vaultInfo?.vaultName || "HermesBrain"}</span> ({vaultInfo?.totalNotes ?? "..."})</span>
        </div>

        {/* AI Engine Status Badge */}
        {llmInfo?.isOnline ? (
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-300" title="Nine Router siap menjawab">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>⚡ AI Engine: Online</span>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-400" title="Nine Router offline">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
            <span>⚠️ AI Engine: Offline</span>
          </div>
        )}

        {/* Multilingual Badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-300">
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
          <span>All Languages</span>
        </div>

        {/* Web Ingestion Badge */}
        <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-300" title="Tempel URL web apa saja untuk diserap ke Obsidian">
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
          <span>Web Explore</span>
        </div>
      </div>

      {/* Right: + New Chat quick action */}
      <div className="flex items-center gap-2">
        <button
          onClick={createNewChat}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium text-zinc-200 transition-all active:scale-95"
          title="Start a new chat"
        >
          <PlusIcon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">New Chat</span>
        </button>
      </div>
    </header>
  );
}
