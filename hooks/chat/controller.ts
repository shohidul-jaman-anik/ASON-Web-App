import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MessageType, MessagesState } from "./type";

export const messagesInitialState: MessagesState = {
  messages: [],
};

const messagesController = createSlice({
  name: "messages",
  initialState: messagesInitialState,
  reducers: {
    setMessages: (state, action: PayloadAction<MessageType[]>) => {
      state.messages = action.payload;
    },
    addMessage: (state, action: PayloadAction<MessageType>) => {
      state.messages.push(action.payload);
    },
    updateMessage: (state, action: PayloadAction<MessageType>) => {
      if (state.messages.length > 0) {
        const lastIndex = state.messages.length - 1;
        state.messages[lastIndex] = { ...state.messages[lastIndex], ...action.payload };
      }
    },
    clearMessages: (state) => {
      state.messages = [];
    },
  },
});

export const { setMessages, addMessage, updateMessage, clearMessages } = messagesController.actions;
export default messagesController.reducer;
