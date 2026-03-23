
import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga'
import Saga from './sagas/Saga';
import { userReducer } from './sagas/slice';
const sagaMiddleware = createSagaMiddleware();

const rootReducers = {
  users: userReducer,
};

const store = configureStore({
  reducer: rootReducers,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sagaMiddleware),
});

sagaMiddleware.run(Saga);

export default store;