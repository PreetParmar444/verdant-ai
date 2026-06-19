export interface AIResponse {

  summary: string;

  tips: string[];

  carbon_saved: string;

  challenge: string;

}

export interface ChatMessage {

  id: string;

  role: "user" | "assistant";

  content: string | AIResponse;

  createdAt: number;

}

export interface ChatState {

  messages: ChatMessage[];

  loading: boolean;

}