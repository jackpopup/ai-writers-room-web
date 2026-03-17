"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function DraftPage() {
  const router = useRouter();
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("draftData");
    if (!stored) {
      router.push("/write");
      return;
    }

    const data = JSON.parse(stored);

    fetch("/api/draft", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(async (res) => {
      const reader = res.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) return;

      let accumulated = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setDraft(accumulated);
      }
      setLoading(false);
    });
  }, [router]);

  function handleCopy() {
    navigator.clipboard.writeText(draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownload() {
    const blob = new Blob([draft], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "초안.md";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">초안 작성</h1>
          <p className="text-gray-400 mt-1">
            {loading ? "AI 전문가가 초안을 작성하고 있습니다..." : "초안이 완성되었습니다"}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            disabled={!draft}
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-colors disabled:opacity-50"
          >
            {copied ? "✅ 복사됨" : "📋 복사"}
          </button>
          <button
            onClick={handleDownload}
            disabled={!draft}
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-colors disabled:opacity-50"
          >
            💾 다운로드
          </button>
        </div>
      </div>

      <div
        ref={contentRef}
        className="bg-white/5 border border-white/10 rounded-xl p-8 min-h-[60vh]"
      >
        {draft ? (
          <div className="prose prose-invert prose-lg max-w-none whitespace-pre-wrap leading-relaxed">
            {draft}
            {loading && (
              <span className="inline-block w-2 h-5 bg-blue-400 animate-pulse ml-1" />
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center h-[60vh] text-gray-500">
            <div className="text-center">
              <div className="text-4xl mb-4 animate-bounce">✍️</div>
              <p>초안을 작성하고 있습니다...</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-4 mt-6">
        <button
          onClick={() => router.push("/write")}
          className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
        >
          새로운 글 쓰기
        </button>
        <button
          onClick={() => router.push("/write/brainstorm")}
          className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
        >
          다른 각도로 다시 쓰기
        </button>
      </div>
    </div>
  );
}
