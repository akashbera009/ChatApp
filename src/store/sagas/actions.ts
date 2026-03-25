import { DELETE_USER_REQUEST, MESSAGE_REQUEST, UPDATE_USER_REQUEST, USER_LIST_REQUEST } from './constants';

export function getUserList() {
    return {
        type: USER_LIST_REQUEST,
    };
}
// messages 
export const getMessages = ({ page, limit }: { page: number, limit: number }) => ({
    type : MESSAGE_REQUEST , 
    payload : {
        page , 
        limit
    }
})
export const updateUser = (user: any) => ({
    type: UPDATE_USER_REQUEST,
    payload: user,
});

export const deleteUser = (id: number) => ({
    type: DELETE_USER_REQUEST,
    payload: id,
});