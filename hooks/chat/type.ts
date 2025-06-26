import { ChangeEventHandler } from "react";

export type SearchResult = {
  title?: string;
  link?: string;
  snippet?: string;
  position?: number;
}

export type MessageType = {
    prompt?: string;
    reply?: string;
    err?: string;
    search_results?: SearchResult[];
  }
  
export type MessagesState = {
    messages: MessageType[];
}

/* Here All Type for Chat */
export type MessageProps = {
  className?: string;
  value: string;
  onChange: ChangeEventHandler<HTMLTextAreaElement>;
  placeholder?: string;
  generationMessage?: boolean;
  onSubmit?: () => void;
  onStop?: () => void;
  setShowPhotoGenerator?: (value: boolean) => void;
}