
"use client";

import { useEffect, useState } from "react";

type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google"
  | "Mistral"
  | "DeepSeek"
  | "Together AI";

type Workload = {
  id: number;
  name: string;
  provider: Provider;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  taskType: string;
  quality: string;
  repeatedPrefixShare: number;
  batchEligibleShare: number;
};

const models: Record<Provider, string[]> = {
  OpenAI: ["GPT-5.2 (Flagship)", "GPT-5 mini (Mid-tier)", "GPT-5 nano (Smallest)"],
  Anthropic: [
    "Claude Opus (Flagship)",
    "Claude Sonnet (Mid-tier)",
    "Claude Haiku (Smallest)",
  ],
  Google: [
    "Gemini Pro (Flagship)",
    "Gemini Flash (Mid-tier)",
    "Gemini Flash-Lite (Smallest)",
  ],
  Mistral: [
    "Mistral Large (Flagship)",
    "Mistral Medium (Mid-tier)",
    "Mistral Small (Smallest)",
  ],
  DeepSeek: [
    "DeepSeek Reasoner (Flagship)",
    "DeepSeek Chat (Mid-tier)",
    "DeepSeek small model (Smallest)",
  ],
  "Together AI": [
    "Llama 4 Maverick (Flagship)",
    "Llama 4 Scout (Mid-tier)",
    "Qwen open-weight model (Smallest)",
  ],
};

const providers = Object.keys(models) as Provider[];

const createWorkload = (id: number): Workload => ({
  id,
  name: `Workload ${id}`,
  provider: "OpenAI",
  model: models.OpenAI[1],
  requests: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "Chat / Customer support",
  quality: "Balanced",
  repeatedPrefixShare: 0,
  batchEligibleShare: 0,
});

export default function Home() {
  const [workloads, setWorkloads] = useState<Workload[]>([
    createWorkload(1),
  ]);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState("");

  // Load saved workloads from this browser.
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tokenpilot-workloads");
      if (saved) {
        const parsed = JSON.parse(saved) as Workload[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWorkloads(parsed);
        }
      }
    } catch {
      console.warn("Could not load saved workloads.");
    }
    setLoaded(true);
  }, []);

  // Save whenever workloads change.
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("tokenpilot-workloads", JSON.stringify(workloads));
    }
  }, [workloads, loaded]);

  function addWorkload() {
    const nextId =
      workloads.length > 0
        ? Math.max(...workloads.map((workload) => workload.id)) + 1
        : 1;

    setWorkloads([...workloads, createWorkload(nextId)]);
    setMessage("");
  }

  function removeWorkload(id: number) {
    if (workloads.length === 1) {
      setMessage("At least one workload is required.");
      return;
    }

    setWorkloads(workloads.filter((workload) => workload.id !== id));
    setMessage("");
  }

  function updateWorkload(
    id: number,
    field: keyof Workload,
    value: string | number
  ) {
    setWorkloads((current) =>
      current.map((workload) => {
        if (workload.id !== id) return workload;

        // Changing provider also selects a model from that provider.
        if (field === "provider") {
          const provider = value as Provider;
          return {
            ...workload,
            provider,
            model: models[provider][1],
          };
        }

        return { ...workload, [field]: value };
      })
    );
    setMessage("");
  }

  function handleAnalyze(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      `${workloads.length} workload(s) saved. The cost analysis feature is our next step.`
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            Meterline LLM Cost Optimizer
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            TokenPilot
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Understand your AI workload and find opportunities to reduce
            monthly LLM spending.
          </p>
        </header>

        <form onSubmit={handleAnalyze} className="space-y-6">
          {workloads.map((workload, index) => (
            <section
              key={workload.id}
              className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-xl sm:p-7"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-semibold">
                  Workload {index + 1}
                </h2>
                <button
                  type="button"
                  onClick={() => removeWorkload(workload.id)}
                  className="rounded-lg border border-red-400/40 px-3 py-2 text-sm text-red-300 hover:bg-red-400/10"
                >
                  Remove
                </button>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">
                    Workload name
                  </span>
                  <input
                    required
                    value={workload.name}
                    onChange={(e) =>
                      updateWorkload(workload.id, "name", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 outline-none focus:border-violet-400"
                    placeholder="e.g. Customer support chatbot"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">
                    AI provider
                  </span>
                  <select
                    value={workload.provider}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "provider",
                        e.target.value
                      )
                    }
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 outline-none focus:border-violet-400"
                  >
                    {providers.map((provider) => (
                      <option key={provider} value={provider}>
                        {provider}
                        {provider === "Together AI"
                          ? " (hosted open-weight models)"
                          : ""}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-sm text-slate-300">
                    Model
                  </span>
                  <select
                    value={workload.model}
                    onChange={(e) =>
                      updateWorkload(workload.id, "model", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 outline-none focus:border-violet-400"
                  >
                    {models[workload.provider].map((model) => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">
                    Requests per month
                  </span>
                  <input
                    type="number"
                    min="1"
                    required
                    value={workload.requests}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "requests",
                        Number(e.target.value)
                      )
                    }
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 outline-none focus:border-violet-400"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">
                    Average input tokens per request
                  </span>
                  <input
                    type="number"
                    min="0"
                    required
                    value={workload.inputTokens}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "inputTokens",
                        Number(e.target.value)
                      )
                    }
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 outline-none focus:border-violet-400"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">
                    Average output tokens per request
                  </span>
                  <input
                    type="number"
                    min="0"
                    required
                    value={workload.outputTokens}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "outputTokens",
                        Number(e.target.value)
                      )
                    }
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 outline-none focus:border-violet-400"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">
                    Task type
                  </span>
                  <select
                    value={workload.taskType}
                    onChange={(e) =>
                      updateWorkload(workload.id, "taskType", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 outline-none focus:border-violet-400"
                  >
                    {[
                      "Chat / Customer support",
                      "Coding",
                      "Summarization",
                      "Data extraction",
                      "Classification",
                      "Content generation",
                      "Other",
                    ].map((task) => (
                      <option key={task} value={task}>
                        {task}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">
                    Quality requirement
                  </span>
                  <select
                    value={workload.quality}
                    onChange={(e) =>
                      updateWorkload(workload.id, "quality", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 outline-none focus:border-violet-400"
                  >
                    <option value="Economy">Economy</option>
                    <option value="Balanced">Balanced</option>
                    <option value="High">High</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">
                    Repeated-prefix share (%)
                  </span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={workload.repeatedPrefixShare}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "repeatedPrefixShare",
                        Number(e.target.value)
                      )
                    }
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 outline-none focus:border-violet-400"
                  />
                  <span className="mt-1 block text-xs text-slate-500">
                    Percentage of input tokens that repeat across requests.
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">
                    Batch-eligible share (%)
                  </span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={workload.batchEligibleShare}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "batchEligibleShare",
                        Number(e.target.value)
                      )
                    }
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 outline-none focus:border-violet-400"
                  />
                  <span className="mt-1 block text-xs text-slate-500">
                    Percentage of requests that can wait for batch processing.
                  </span>
                </label>
              </div>
            </section>
          ))}

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={addWorkload}
              className="rounded-lg border border-violet-400 px-5 py-3 font-semibold text-violet-300 hover:bg-violet-400/10"
            >
              + Add Another Workload
            </button>

            <button
              type="submit"
              className="rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-500"
            >
              Save and Continue
            </button>
          </div>

          {message && (
            <p role="status" className="rounded-lg bg-slate-800 p-4 text-sm text-green-300">
              {message}
            </p>
          )}

          <p className="text-sm text-slate-500">
            Your workload entries are saved in this browser automatically.
          </p>
        </form>
      </div>
    </main>
  );
}
