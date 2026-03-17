"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface AgentResult {
  id: string;
  name: string;
  role: string;
  emoji: string;
  color: string;
  suggestion: string;
}

export default function BrainstormPage() {
  const router = useRouter();
  const [agents, setAgents] = useState<AgentResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [writeData, setWriteData] = useState<{
    purpose: string;
    media: string;
    material: string;
  } | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("writeData");
    if (!stored) {
      router.push("/write");
      return;
    }

    const data = JSON.parse(stored);
    setWriteData(data);

    fetch("/api/brainstorm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((result) => {
        setAgents(result.agents);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router]);

  function handleSelect(agentId: string) {
    setSelectedAgent(agentId);
  }

  function handleDraft() {
    if (!selectedAgent || !writeData) return;

    const agent = agents.find((a) => a.id === selectedAgent);
    sessionStorage.setItem(
      "draftData",
      JSON.stringify({
        ...writeData,
        agentId: selectedAgent,
        angle: agent?.suggestion || "",
      })
    );

    router.push("/write/draft");
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">야마 브레인스토밍</h1>
        <p className="text-gray-400 mb-8">
          4명의 전문가가 각자의 각도를 분석하고 있습니다...
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-xl bg-white/5 border border-white/10 p-6 animate-pulse"
            >
              <div className="h-8 bg-white/10 rounded mb-4 w-1/3" />
              <div className="space-y-2">
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-5/6" />
                <div className="h-4 bg-white/10 rounded w-4/6" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">야마 브레인스토밍</h1>
      <p className="text-gray-400 mb-8">
        4명의 전문가가 제안한 각도입니다. 마음에 드는 방향을 선택하세요.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {agents.map((agent) => (
          <button
            key={agent.id}
            onClick={() => handleSelect(agent.id)}
            className={`text-left rounded-xl border p-6 transition-all ${
              selectedAgent === agent.id
                ? "border-blue-500 bg-blue-500/10 ring-2 ring-blue-500/30"
                : "border-white/10 bg-white/5 hover:border-white/20"
            }`}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">{agent.emoji}</span>
              <div>
                <div className="font-semibold">{agent.name}</div>
                <div className="text-xs text-gray-500">{agent.role}</div>
              </div>
            </div>
            <div className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
              {agent.suggestion}
            </div>
          </button>
        ))}
      </div>

      <button
        onClick={handleDraft}
        disabled={!selectedAgent}
        className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl text-lg transition-colors"
      >
        {selectedAgent
          ? `✏️ ${agents.find((a) => a.id === selectedAgent)?.name}의 각도로 초안 작성`
          : "각도를 선택하세요"}
      </button>
    </div>
  );
}
