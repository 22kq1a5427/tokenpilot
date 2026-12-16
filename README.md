
# TokenPilot – LLM Cost Optimizer

TokenPilot is an LLM cost optimization tool designed to help businesses understand their AI workload usage and identify opportunities to reduce monthly LLM spending.

## Project Overview

Businesses use different AI providers and models for tasks such as customer support, coding, summarization, and content generation.

TokenPilot aims to analyze these workloads and recommend cost-efficient alternatives while maintaining the required quality.

## Current Features

- Add multiple AI workloads.
- Select from six provider categories:
  - OpenAI
  - Anthropic
  - Google
  - Mistral
  - DeepSeek
  - Together AI (hosted open-weight models)
- Select a model for each provider.
- Enter monthly request volume.
- Enter average input and output tokens.
- Select task type and quality requirement.
- Enter repeated-prefix and batch-eligible percentages.
- Automatically save workload data in browser local storage.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Git and GitHub

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/22kq1a5427/tokenpilot.git
```

Move into the project directory:

```bash
cd tokenpilot
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Project Status

The initial multi-workload input feature is implemented.

Upcoming features:

- Plain-English workload intake using an LLM.
- Deterministic LLM cost calculation engine.
- Model optimization recommendations.
- Cost comparison dashboard.
- Email capture and database integration.
- Public shareable reports.

## Author

TokenPilot – Credex Web Development Internship Assignment
