import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
      <div className="max-w-2xl text-center space-y-8">
        <h1 className="text-5xl font-bold tracking-tight">
          AI가 쓴 티 안 나는
          <br />
          <span className="text-blue-400">글쓰기 에이전트 팀</span>
        </h1>

        <p className="text-xl text-gray-400 leading-relaxed">
          시니어 기자, 카피라이터, PD, 편집자 —<br />
          4명의 AI 전문가가 야마를 잡고 초안을 씁니다.
        </p>

        <div className="grid grid-cols-4 gap-4 py-6">
          {[
            { emoji: "📰", name: "시니어 기자", desc: "팩트 기반 각도" },
            { emoji: "✍️", name: "카피라이터", desc: "후킹·임팩트" },
            { emoji: "🎬", name: "PD", desc: "스토리텔링" },
            { emoji: "📋", name: "편집자", desc: "독자 관점" },
          ].map((agent) => (
            <div
              key={agent.name}
              className="rounded-xl bg-white/5 border border-white/10 p-4 text-center"
            >
              <div className="text-3xl mb-2">{agent.emoji}</div>
              <div className="font-medium text-sm">{agent.name}</div>
              <div className="text-xs text-gray-500 mt-1">{agent.desc}</div>
            </div>
          ))}
        </div>

        <Link
          href="/write"
          className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
        >
          글쓰기 시작 →
        </Link>

        <div className="text-sm text-gray-600 space-y-1">
          <p>소재를 넣으면 → 4가지 각도 제안 → 선택하면 초안 완성</p>
        </div>
      </div>
    </div>
  );
}
