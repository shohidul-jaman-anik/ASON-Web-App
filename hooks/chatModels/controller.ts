import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { ChatModelState } from "./type";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const chatModelsInitialState: ChatModelState = {
  models: [],
  loading: false,
  error: null,
  anonymously: "",
};

export const fetchModels = createAsyncThunk("chatModels/fetchModels", async () => {
  const response = await axios.get(`${BASE_URL}/api-endpoint/all-model-web`);
  // console.log(response);
  return {
    models: response?.data?.data,
    anonymously: response?.data?.anonymously, // <-- Ensure `anonymously` is a string
  };
});

// Update a chat model (Admin Action)
export const updateModel = createAsyncThunk(
  "chatModels/updateModel",
  async ({ title, enabled, isDefault }: { title: string; enabled: boolean; isDefault: boolean }) => {
    await axios.patch(`${BASE_URL}/api-endpoint/update-model`, {
      title,
      enabled,
      default: isDefault,
    });
    return { title, enabled, isDefault };
  }
);

const chatModelsController = createSlice({
  name: "chatModels",
  initialState: chatModelsInitialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchModels.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchModels.fulfilled, (state, action) => {
        state.loading = false;
        state.models = action.payload.models;
        state.anonymously = action.payload.anonymously; // <-- Store `anonymously`
      })
      .addCase(fetchModels.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch models";
      })
      .addCase(updateModel.fulfilled, (state, action) => {
        state.models = state.models.map((model) =>
          model.title === action.payload.title
            ? { ...model, enabled: action.payload.enabled, isDefault: action.payload.isDefault }
            : model
        );
      });
  },
});

export default chatModelsController.reducer;
export { chatModelsController, chatModelsInitialState };