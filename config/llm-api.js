require('dotenv').config();

module.exports = {
  model: {
    name: process.env.LLM_MODEL,
    context_length: Number(process.env.LLM_CONTEXT_LENGTH ?? 4096),
    max_output_tokens: Number(process.env.LLM_MAX_OUTPUT_TOKENS ?? 4096),
    top_k: Number(process.env.LLM_TOP_K ?? 40),
    top_p: Number(process.env.LLM_TOP_P ?? 0.95),
    min_p: Number(process.env.LLM_MIN_P ?? 0.05),
    repeat_penalty: Number(process.env.LLM_REPEAT_PENTALTY ?? 1.1),
    temperature: Number(process.env.LLM_TEMPERATURE ?? 0.8),
    store: [true, 'true'].includes(process.env.LLM_STORE),
    reasoning: process.env.LLM_REASONING ? process.env.LLM_REASONING : undefined,
  },
  scheme: process.env.LLM_SCHEME ?? 'http',
  host: process.env.LLM_HOST ?? 'localhost',
  port: Number(process.env.LLM_PORT ?? 1234),
  actions: {
    chat: {
      verb: process.env.LLM_CHAT_VERB ?? 'POST',
      path: process.env.LLM_CHAT_PATH,
      headers: [
        {
          name: 'Content-Type',
          value: process.env.LLM_CHAT_REQUEST_TYPE ?? process.env.LLM_REQUEST_TYPE ?? 'application/json',
        },
        {
          name: 'Accept',
          value: process.env.LLM_CHAT_RESPONSE_TYPE ?? process.env.LLM_RESPONSE_TYPE ?? 'application/json',
        },
      ],
    },
  },
};
