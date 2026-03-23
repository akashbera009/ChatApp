import { USER_LIST_FAILURE, USER_LIST_SUCCESS } from "./constants";

const initialState = {
    users: []
};

export const userReducer = (state = initialState, action: any) => {
    switch (action.type) {
        case USER_LIST_SUCCESS:
            return {
                ...state,
                users: action.payload
            };
        case USER_LIST_FAILURE:
            return {
                users:[]
            }
        default:
            return state;
    }
};