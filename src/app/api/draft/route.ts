import { NextRequest } from "next/server";
import { AGENTS, getDraftPrompt } from "@/lib/agents";
import { streamClaude } from "@/lib/claude";

export async function POST(req: NextRequest) {
  const { purpose, media, material, agentId, angle } = await req.json();

  const agent = AGENTS.find((a) => a.id === agentId) || AGENTS[0];
  const systemPrompt = getDraftPrompt(agent);

  const userMessage = `## 글의 목적
${purpose || "기획기사"}

## 게재 매체
${media || "경제지"}

## 선택된 각도/방향
${angle}

## 소재/자료
${material}

---

위 각도와 소재를 바탕으로 **완성된 기사 초안**을 작성해주세요.

요구사항:
- 마크다운 형식 (제목 #, 소제목 ##, 본문)
- 기사 분량: 2000-4000자
- AI가 쓴 티가 절대 나지 않도록
- 게재 매체의 톤에 맞게
- 리드문(첫 1-2문장)이 독자를 잡아야 함`;

  const stream = streamClaude(systemPrompt, userMessage);

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      const messageStream = await stream;
      for await (const event of messageStream) {
        if (
          event.type === "content_block_delta" &&
          event.delta.type === "text_delta"
        ) {
          controller.enqueue(encoder.encode(event.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
    },
  });
}
