import OpenAI from 'openai';
import type { AppConfig } from '../config/env.js';

export interface LlmClient {
  json<T>(system: string, user: string): Promise<T>;
}

export class OpenAiCompatibleClient implements LlmClient {
  private readonly client: OpenAI;
  private readonly model: string;
  private readonly temperature: number;

  constructor(config: AppConfig) {
    const local = config.LLM_PROVIDER === 'llamacpp';
    this.client = new OpenAI({
      apiKey: local ? config.LLAMACPP_API_KEY : config.OPENAI_API_KEY,
      baseURL: local ? config.LLAMACPP_BASE_URL : config.OPENAI_BASE_URL,
      timeout: config.LLM_TIMEOUT_MS
    });
    this.model = local ? config.LLAMACPP_MODEL : config.OPENAI_MODEL;
    this.temperature = config.LLM_TEMPERATURE;
  }

  async json<T>(system: string, user: string): Promise<T> {
    const response = await this.client.chat.completions.create({
      model: this.model,
      temperature: this.temperature,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user }
      ]
    });
    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('LLM returned no content');
    return JSON.parse(content) as T;
  }
}
