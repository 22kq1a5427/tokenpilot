
"use client";

import { useState } from "react";

type Workload = {
  id: number;
  name: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
};

export default function Home() {
  const [workloads, setWorkloads] = useState<Workload[]>([
    {
      id: 1,
      name: "Customer Support",
      model: "GPT-4o",
      requests: 10000,
      inputTokens: 1000,
      outputTokens: 500,
    },
  ]);

  function addWorkload() {
    const newWorkload: Workload = {
      id: Date.now(),
      name: "",
      model: "GPT-4o",
      requests: 10000,
      inputTokens: 1000,
      outputTokens: 500,
    };

    setWorkloads([...workloads, newWorkload]);
  }

  function removeWorkload(id: number) {
    setWorkloads(workloads.filter((item) => item.id !== id));
  }

  function updateWorkload(
    id: number,
    field: keyof Workload,
    value: string | number
  ) {
    setWorkloads(
      workloads.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  return (
    <main className="min-h-screen bg-[#080d1c] text-white">
      <nav className="flex justify-between px-8 py-6">
        <h1 className="text-2xl font-bold text-violet-400">
          TokenPilot
        </h1>
        <span className="text-gray-400">AI Cost Optimizer</span>
      </nav>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <h2 className="text-4xl font-bold">
          Optimize your AI costs
        </h2>

        <p className="mt-3 text-gray-400">
          Add your AI workloads to understand your monthly spending.
        </p>

        <div className="mt-8 space-y-6">
          {workloads.map((workload, index) => (
            <div
              key={workload.id}
              className="space-y-5 rounded-2xl border border-gray-700 bg-[#111a2e] p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">
                  Workload {index + 1}
                </h3>

                <button
                  onClick={() => removeWorkload(workload.id)}
                  className="text-sm text-red-400 hover:text-red-300"
                >
                  Remove
                </button>
              </div>

              <div>
                <label className="mb-2 block">Workload name</label>
                <input
                  value={workload.name}
                  onChange={(e) =>
                    updateWorkload(workload.id, "name", e.target.value)
                  }
                  placeholder="Example: Customer Support"
                  className="w-full rounded-lg border border-gray-600 bg-[#080d1c] p-3"
                />
              </div>

              <div>
                <label className="mb-2 block">AI Model</label>
                <select
                  value={workload.model}
                  onChange={(e) =>
                    updateWorkload(workload.id, "model", e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-600 bg-[#080d1c] p-3"
                >
                  <option>GPT-4o</option>
                  <option>Claude Sonnet</option>
                  <option>Gemini Flash</option>
                  <option>Mistral Large</option>
                  <option>DeepSeek Chat</option>
                </select>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="mb-2 block">Requests/month</label>
                  <input
                    type="number"
                    min="0"
                    value={workload.requests}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "requests",
                        Number(e.target.value)
                      )
                    }
                    className="w-full rounded-lg border border-gray-600 bg-[#080d1c] p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block">Input tokens/request</label>
                  <input
                    type="number"
                    min="0"
                    value={workload.inputTokens}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "inputTokens",
                        Number(e.target.value)
                      )
                    }
                    className="w-full rounded-lg border border-gray-600 bg-[#080d1c] p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block">Output tokens/request</label>
                  <input
                    type="number"
                    min="0"
                    value={workload.outputTokens}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "outputTokens",
                        Number(e.target.value)
                      )
                    }
                    className="w-full rounded-lg border border-gray-600 bg-[#080d1c] p-3"
                  />
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={addWorkload}
            className="w-full rounded-lg border border-dashed border-violet-500 py-4 text-violet-300 hover:bg-violet-500/10"
          >
            + Add Another Workload
          </button>

          <button
            onClick={() => alert(`Total workloads: ${workloads.length}`)}
            className="w-full rounded-lg bg-violet-600 py-4 font-semibold hover:bg-violet-700"
          >
            Analyze My AI Costs
          </button>
        </div>
      </section>
    </main>
  );
}
