export interface LlmAdapter {
  generateResponse(
    systemPrompt: string,
    history: { sender: 'user' | 'bot'; text: string }[],
    message: string
  ): Promise<string>;
}
