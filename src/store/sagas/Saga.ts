import { all, call, put, takeEvery, takeLatest } from "redux-saga/effects"
import { USER_LIST_REQUEST, USER_LIST_FAILURE, USER_LIST_SUCCESS, MESSAGE_SUCCESS, MESSAGE_FAILURE, MESSAGE_REQUEST } from "./constants"
import { fetchPaginatedMessagesApi, fetchUsersApi } from "./api";

// get users 
function* userList(): Generator<any, void, any> {
    try {
        const data = yield call(fetchUsersApi)
        yield put({ type: USER_LIST_SUCCESS, payload: data.users });
    } catch (error) {
        yield put({ type: USER_LIST_FAILURE, payload: error });
    }
}
function* paginatedMessages(action: any): Generator<any, void, any> {
    try {
        const { page, limit } = action.payload
        const data = yield call(fetchPaginatedMessagesApi, { page, limit })
        yield put({ type: MESSAGE_SUCCESS, payload: data })
    } catch (e) {
        yield put({ type: MESSAGE_FAILURE, payload: e })
    }
}
function* Saga() {
    yield all([
        takeEvery(USER_LIST_REQUEST, userList),
        takeLatest(MESSAGE_REQUEST, paginatedMessages)
    ])
}
export default Saga