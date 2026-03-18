require('dotenv').config();

module.exports = {
  model: process.env.LLM_MODEL,
  scheme: process.env.LLM_SCHEME,
  host: process.env.LLM_HOST,
  port: process.env.LLM_PORT,
  actions: {
    chat: {
      verb: process.env.LLM_CHAT_VERB,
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
