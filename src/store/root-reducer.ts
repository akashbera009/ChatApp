
import usersReducer from './slices/users.slice';
import { UsersStateType } from '../types/user.types';

export type StateType = {
  users: UsersStateType;
};

const rootReducers = {
  users: usersReducer,
};

export default rootReducers;