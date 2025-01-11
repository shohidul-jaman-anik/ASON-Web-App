import { combineReducers } from "redux";
import { configureStore } from '@reduxjs/toolkit';
import modelReducer, { modelInitialState } from './model/controller';
import uiReducer, { uiInitialState } from './ui/controller';
import userReducer, {userInitialState} from './user/controller';

const rootReducer = combineReducers({
    model: modelReducer,
    ui: uiReducer,
    user: userReducer
});

export type RootReducerType = ReturnType<typeof rootReducer>;
export const store = configureStore({
    reducer: rootReducer,
    preloadedState: {
        model: modelInitialState,
        ui: uiInitialState,
        user: userInitialState
    },
    devTools: true,
    middleware: (getDefaultMiddleware: any) => getDefaultMiddleware({ thunk: true })
});

