import { serverLink } from "../../utils/common";

export const fetchUsersApi = async () => {
    const res = await fetch('https://dummyjson.com/users');
    return res.json();
};
export const fetchPaginatedMessagesApi = async ({ page, limit }: { page: number, limit: number }) => {
    const res = await fetch(`${serverLink}/messages?page=${page}&limit=${limit}`);
    return res.json()
}