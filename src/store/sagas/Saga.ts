import { all, call, put, takeEvery } from "redux-saga/effects"
import { USER_LIST_REQUEST, USER_LIST_FAILURE, USER_LIST_SUCCESS } from "./constants"
import { fetchUsersApi } from "./api";

// get users 
function* userList(): Generator<any, void, any> {
    try {
        const data = yield call(fetchUsersApi)
        yield put({ type: USER_LIST_SUCCESS, payload: data.users });
    } catch (error) {
        yield put({ type: USER_LIST_FAILURE, payload: error });
    }
}
function* Saga() {
    yield all([
        takeEvery(USER_LIST_REQUEST, userList)
    ])
}
export default Saga