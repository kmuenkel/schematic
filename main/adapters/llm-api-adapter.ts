import api from '../../config/llm-api';

export default async <T = any>(action: keyof typeof api.actions, content?: Record<string, any>, queryParams?: Record<string, any>) => {
  if (!api.actions[action]) {
    throw new Error(`"${action}" action not configured.`);
  }

  const method = api.actions[action].verb;
  const basePath = api.scheme + '://' + api.host + ':' + api.port;
  const queryString = queryParams ? '?' + new URLSearchParams(queryParams).toString() : '';
  const route = basePath + '/' + api.actions[action].path + queryString;
  const json = content ? JSON.stringify(content) : undefined;
  const body = api.actions[action].verb !== 'GET' ? json : undefined;
  const headers = api.actions[action].headers.reduce((headers: Headers, header) => {
    const setHeaderValue = (headers: Headers, headerValue: string) => {
      headers.append(header.name, headerValue);

      return headers;
    };

    return Array.isArray(header.value) ? header.value.reduce(setHeaderValue, headers) : setHeaderValue(headers, header.value);
  }, new Headers());

  const expectsJson = headers.get('Accept') === 'application/json';

  return await fetch(route, { method, headers, body })
    .then<T>((response) => ((expectsJson ? response.json() : response) as T));
}
