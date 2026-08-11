import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface initialStateType {
  value: number;
}

const initialState: initialStateType = {
  value: 0,
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    incrementByValue: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
    decrement: (state) => {
      if(state.value > 0) {
        state.value -= 1;
      }
    }
  }
});

export const { increment, incrementByValue, decrement } = counterSlice.actions;
export default counterSlice.reducer;