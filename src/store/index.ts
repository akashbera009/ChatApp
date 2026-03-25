
import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga'
import Saga from './sagas/Saga';
import logger from 'redux-logger'

import { userReducer } from './sagas/slice';
import { messaheReducer } from './sagas/messageSlice';
const sagaMiddleware = createSagaMiddleware();

const rootReducers = {
  users: userReducer,
  messages : messaheReducer
};

const store = configureStore({
  reducer: rootReducers,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sagaMiddleware).concat(logger),
});

sagaMiddleware.run(Saga);


import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export default store;