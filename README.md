# Arrowword Forge

Draft modular MVP for generating arrowword puzzles from a topic, source text, or manual word list.

## Modules

- pluggable OpenAI-compatible LLM client
- topic/text candidate generation
- deterministic normalization
- LLM clue generation and deterministic validation
- static JSON template validation
- backtracking template filler
- completed puzzle JSON assembly and validation
- SVG, PNG, and two-page PDF export
- CLI orchestration

## LLM providers

Copy `.env.example` to `.env`.

### OpenAI

```env
LLM_PROVIDER=openai
OPENAI_API_KEY=...
OPENAI_MODEL=gpt-5-mini
```

### llama.cpp on the local network

Start llama.cpp with its OpenAI-compatible server and configure:

```env
LLM_PROVIDER=llamacpp
LLAMACPP_BASE_URL=http://192.168.1.100:8080/v1
LLAMACPP_MODEL=qwen3.6-27b-q4
LLAMACPP_API_KEY=local
```

Both providers use the same `OpenAiCompatibleClient` implementation.

## Setup

```bash
npm install
cp .env.example .env
npm test
npm run build
```

## Generate

```bash
npm run dev -- generate \
  --source examples/topic.json \
  --template templates/demo-7x7.json \
  --out output/puzzle.json
```

## Render

```bash
npm run dev -- render --puzzle output/puzzle.json --out output/puzzle.svg
npm run dev -- render --puzzle output/puzzle.json --out output/puzzle.png
npm run dev -- render --puzzle output/puzzle.json --out output/puzzle.pdf
```

## Current limitations

- right/down arrows only
- one clue per clue cell
- first valid solver result rather than top-N optimization
- minimal SVG clue wrapping
- no EPUB/PDF ingestion yet
- local llama.cpp must support OpenAI-compatible chat completions and JSON output
