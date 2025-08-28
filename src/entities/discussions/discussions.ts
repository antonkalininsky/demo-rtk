import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface Discussion {
  id: string;
  date: string;
  text: string;
}

export interface DiscussionHead extends Discussion {
  answers: Discussion[];
}

export interface DiscussionsState {
  list: DiscussionHead[];
}

const initialState: DiscussionsState = {
  list: [],
};

export const discussionsSlice = createSlice({
  name: "discussions",
  initialState,
  reducers: {
    createDiscussion: (state, action: PayloadAction<string>) => {
      const item: DiscussionHead = {
        id: `${Date.now()}`,
        date: new Date().toString(),
        text: action.payload,
        answers: [],
      };
      state.list = [item, ...state.list];
    },
    addAnswer: (
      state,
      action: PayloadAction<{ discussionId: string; text: string }>
    ) => {
      const result = state.list.find(
        (item) => item.id === action.payload.discussionId
      );
      if (!result) return;
      const item: Discussion = {
        id: `${Date.now()}`,
        date: new Date().toString(),
        text: action.payload.text,
      };
      result.answers = [...result.answers, item];
    },
  },
});

// Action creators are generated for each case reducer function
export const { createDiscussion, addAnswer } = discussionsSlice.actions;

export const discussionsReducer = discussionsSlice.reducer;
