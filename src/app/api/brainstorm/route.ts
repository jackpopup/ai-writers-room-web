import { NextRequest, NextResponse } from "next/server";
import { AGENTS } from "@/lib/agents";
import { callClaude } from "@/lib/claude";

export async function POST(req: NextRequest) {
  const { purpose, media, material } = await req.json();

  if (!material) {
    return NextResponse.json(
      { error: "소재를 입력해주세요" },
      { status: 400 }
    );
  }

  const userMessage = `## 글의 목적
${purpose || "기획기사"}

## 게재 매체
${media || "경제지"}

## 소재/자료
${material}

---

위 소재를 바탕으로 기사의 **야마(각도/방향)**를 제안해주세요.

다음 형식으로 답변하세요:
1. **제안 제목**: 이 각도로 쓴다면 제목은?
2. **핵심 각도**: 이 소재를 어떤 관점에서 다룰 것인지 2-3문장
3. **글의 구조**: 섹션 3-5개의 흐름을 한 줄씩
4. **킬러 문장**: 이 각도의 핵심을 담은 한 문장`;

  const results = await Promise.all(
    AGENTS.map(async (agent) => {
      const response = await callClaude(agent.systemPrompt, userMessage);
      return {
        id: agent.id,
        name: agent.name,
        role: agent.role,
        emoji: agent.emoji,
        color: agent.color,
        suggestion: response,
      };
    })
  );

  return NextResponse.json({ agents: results });
}
