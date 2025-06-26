import { createSlice } from "@reduxjs/toolkit";
import { UiStatus } from "./type";


const storedChat = typeof window !== "undefined" ? localStorage.getItem("currChat") : null;

const uiInitialState: UiStatus = {
    currPage: 2,
    currTab: 0,
    currChat: storedChat || "Deepseek-R1-Distill-Qwen-32b",
    leftSidebarVisible: true,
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
        changeChat(state, payload) {
            state.currChat = payload.payload;
        },
        setLeftSidebarVisible(state, action) {
            state.leftSidebarVisible = action.payload;
        },
        toggleLeftSidebar(state) {
            state.leftSidebarVisible = !state.leftSidebarVisible;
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

export const changeChat = (chat: string): any => async (dispatch: any) => {
    // localStorage.setItem("currChat", chat);
    dispatch(uiController.actions.changeChat(chat));
};

export const setLeftSidebarVisible = (visible: boolean): any => async (dispatch: any) => {
    dispatch(uiController.actions.setLeftSidebarVisible(visible));
};

export const toggleLeftSidebar = (): any => async (dispatch: any) => {
    dispatch(uiController.actions.toggleLeftSidebar());
};

