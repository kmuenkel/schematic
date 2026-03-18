import send from '../adapters/llm-api-adapter';

const mockFetch = jest.fn();
global.fetch = mockFetch;

beforeEach(() => mockFetch.mockReset());

describe('send()', () => {
  describe('POST request', () => {
    it('calls fetch with the correct payload', async () => {
      const mockResponse = { reply: 'world' };
      mockFetch.mockResolvedValueOnce({ json: () => Promise.resolve(mockResponse) });

      const requestBody = { message: 'hello' };
      const queryParams = { page: '1', limit: '10' };
      const result = await send('chat', requestBody, queryParams);
      const request = mockFetch.mock.calls[0][1];
      const requestHeaders = request.headers;

      const expectedUrl = 'http://localhost:1234/api/v1/chat?page=1&limit=10';
      const expectedRequest = { method: 'POST', body: JSON.stringify(requestBody) };
      const expectedContentTypeHeader = 'application/json';
      const expectedAcceptHeader = 'application/json';

      expect(mockFetch).toHaveBeenCalledWith(expectedUrl, expect.objectContaining(expectedRequest));
      expect(result).toEqual(mockResponse);
      expect(requestHeaders.get('Content-Type')).toBe(expectedContentTypeHeader);
      expect(requestHeaders.get('Accept')).toBe(expectedAcceptHeader);
    });
  });
});