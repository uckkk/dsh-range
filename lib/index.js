import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "生成范围";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "range",
    description: "生成 [start, end] 的整数序列（含步长）。",
    parameters: {"start":{"type":"integer","required":true,"description":"起始（含）"},"end":{"type":"integer","required":true,"description":"结束（含）"},"step":{"type":"integer","description":"步长，默认 1。"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const step = a.step ?? 1; const r = []; for (let i = a.start; step > 0 ? i <= a.end : i >= a.end; i += step) r.push(i); return { output: r }; })(args),
  }));
}

export { apply, inject, name };
