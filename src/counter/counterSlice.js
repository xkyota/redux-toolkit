import { createSlice } from '@reduxjs/toolkit';

export const counterReducer = createSlice({
	value: 0,
    initialState,


    reducers: {
        increment: (value) => { 
            value+=1; 
        }
    }
});

