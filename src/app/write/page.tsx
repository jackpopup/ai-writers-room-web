"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const PURPOSES = [
  "기획기사",
  "보도자료",
  "블로그/칼럼",
  "SNS 콘텐츠",
  "PR 기사",
];
const MEDIAS = ["경제지", "일간지", "온라인 매체", "사내보/뉴스레터", "블로그"];

export default function WritePage() {
  const router = useRouter();
  const [purpose, setPurpose] = useState("기획기사");
  const [media, setMedia] = useState("경제지");
  const [material, setMaterial] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!material.trim()) return;

    setLoading(true);

    // Store in sessionStorage for next page
    sessionStorage.setItem(
      "writeData",
      JSON.stringify({ purpose, media, material })
    );

    router.push("/write/brainstorm");
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">소재 입력</h1>
      <p className="text-gray-400 mb-8">
        글감을 넣으면 4명의 AI 전문가가 각자의 각도를 제안합니다.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">글의 목적</label>
          <div className="flex flex-wrap gap-2">
            {PURPOSES.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPurpose(p)}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                  purpose === p
                    ? "bg-blue-600 text-white"
                    : "bg-white/5 border border-white/10 hover:bg-white/10"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">게재 매체</label>
          <div className="flex flex-wrap gap-2">
            {MEDIAS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMedia(m)}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                  media === m
                    ? "bg-blue-600 text-white"
                    : "bg-white/5 border border-white/10 hover:bg-white/10"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            소재 / 자료
            <span className="text-gray-500 font-normal ml-2">
              Q&A, 인터뷰, 보도자료, 메모 등 무엇이든
            </span>
          </label>
          <textarea
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
            placeholder="기사의 소재가 될 자료를 자유롭게 붙여넣으세요...&#10;&#10;예: 인터뷰 Q&A, 회사 보도자료, 취재 메모, 통계 데이터 등"
            className="w-full h-64 bg-white/5 border border-white/10 rounded-xl p-4 text-sm leading-relaxed resize-y focus:outline-none focus:border-blue-500 transition-colors"
          />
          <div className="text-right text-xs text-gray-600 mt-1">
            {material.length.toLocaleString()}자
          </div>
        </div>

        <button
          type="submit"
          disabled={!material.trim() || loading}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl text-lg transition-colors"
        >
          {loading ? "에이전트 소집 중..." : "🎯 야마 잡기 — 4명의 전문가 소집"}
        </button>
      </form>
    </div>
  );
}
