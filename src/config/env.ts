import { z } from 'zod';

const schema = z.object({
  LLM_PROVIDER: z.enum(['openai', 'llamacpp']).default('llamacpp'),
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_MODEL: z.string().default('gpt-5-mini'),
  OPENAI_BASE_URL: z.string().url().default('https://api.openai.com/v1'),
  LLAMACPP_BASE_URL: z.string().url().default('http://localhost:8080/v1'),
  LLAMACPP_MODEL: z.string().default('qwen3.6-27b-q4'),
  LLAMACPP_API_KEY: z.string().default('local'),
  LLM_TEMPERATURE: z.coerce.number().min(0).max(2).default(0.2),
  LLM_TIMEOUT_MS: z.coerce.number().positive().default(120000)
});

export type AppConfig = z.infer<typeof schema>;
export const loadConfig = (env: NodeJS.ProcessEnv = process.env): AppConfig => schema.parse(env);
