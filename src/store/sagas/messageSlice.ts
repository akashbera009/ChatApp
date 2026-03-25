import { Message } from "../../modules/chats/GroupChat";
import { MESSAGE_FAILURE, MESSAGE_PREPEND, MESSAGE_REQUEST, MESSAGE_SUCCESS } from "./constants";
// messageSlice.ts
const initialState = {
    messages: [] as Message[],
    initialLoading: false,  // ← only true on very first load
    paginationLoading: false // ← true on page 2, 3, 4...
};

export const messaheReducer = (state = initialState, action: any) => {
    switch (action.type) {
        case MESSAGE_REQUEST:
            return {
                ...state,
                initialLoading: action.payload.page === 1 && state.messages.length === 0,
                paginationLoading: action.payload.page > 1,
            };
        case MESSAGE_SUCCESS:
            return {
                messages: [
                    ...state.messages,
                    ...action.payload.messages.filter(
                        (m: Message) => !state.messages.some((e: Message) => e.id === m.id)
                    )
                ],
                initialLoading: false,
                paginationLoading: false,
            };
        case MESSAGE_PREPEND:
            return {
                ...state,
                messages: [
                    action.payload,
                    ...state.messages
                ]
            };
        case MESSAGE_FAILURE:
            return { ...state, initialLoading: false, paginationLoading: false };
        default:
            return state;
    }
};