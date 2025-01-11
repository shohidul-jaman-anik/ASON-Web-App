import { createSlice } from "@reduxjs/toolkit";
import { UiStatus } from "./type";

const uiInitialState: UiStatus = {
    currPage: 2,
    currTab: 0
};

const uiController = createSlice({
    name: 'uiController',
    initialState: uiInitialState,
    reducers: {
        changePage(state, payload) {
            state.currPage = payload.payload;
        },
        changeTab(state, payload) {
            state.currTab = payload.payload;
        },
    }
});

export default uiController.reducer;
export { uiController, uiInitialState };

export const changePage = (page: number): any => async (dispatch: any) => {
    dispatch(uiController.actions.changePage(page));
};

export const changeTab = (tab: number): any => async (dispatch: any) => {
    dispatch(uiController.actions.changeTab(tab));
};