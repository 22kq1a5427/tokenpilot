
"use client";

import { useState } from "react";

export default function Home() {
  const [model, setModel] = useState("GPT-4o");
  const [requests, setRequests] = useState("10000");
  const [inputTokens, setInputTokens] = useState("1000");
  const [outputTokens, setOutputTokens] = useState("500");

  return (
    <main className="min-h-screen bg-[#080d1c] text-white">
      <nav className="flex justify-between px-8 py-6">
        <h1 className="text-2xl font-bold text-violet-400">
          TokenPilot
        </h1>
        <span className="text-gray-400">AI Cost Optimizer</span>
      </nav>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-4xl font-bold">
          Optimize your AI costs
        </h2>

        <p className="mt-3 text-gray-400">
          Tell us about your current AI workload.
        </p>

        <div className="mt-10 space-y-6 rounded-2xl border border-gray-700 bg-[#111a2e] p-8">
          <div>
            <label className="mb-2 block">Current AI Model</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full rounded-lg border border-gray-600 bg-[#080d1c] p-3"
            >
              <option>GPT-4o</option>
              <option>Claude Sonnet</option>
              <option>Gemini Flash</option>
              <option>Mistral Large</option>
              <option>DeepSeek Chat</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block">Requests per month</label>
            <input
              type="number"
              value={requests}
              onChange={(e) => setRequests(e.target.value)}
              className="w-full rounded-lg border border-gray-600 bg-[#080d1c] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block">Average input tokens per request</label>
            <input
              type="number"
              value={inputTokens}
              onChange={(e) => setInputTokens(e.target.value)}
              className="w-full rounded-lg border border-gray-600 bg-[#080d1c] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block">Average output tokens per request</label>
            <input
              type="number"
              value={outputTokens}
              onChange={(e) => setOutputTokens(e.target.value)}
              className="w-full rounded-lg border border-gray-600 bg-[#080d1c] p-3"
            />
          </div>

          <button
            onClick={() =>
              alert(
                `Model: ${model}\nRequests: ${requests}\nInput tokens: ${inputTokens}\nOutput tokens: ${outputTokens}`
              )
            }
            className="w-full rounded-lg bg-violet-600 py-4 font-semibold hover:bg-violet-700"
          >
            Analyze My AI Costs
          </button>
        </div>
      </section>
    </main>
  );
}
