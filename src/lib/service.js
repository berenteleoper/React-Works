import axios from "axios";

const getData = async (user_id) => {

    const USER_URL = `https://jsonplaceholder.typicode.com/users/${user_id}`;
    const POSTS_URL = `https://jsonplaceholder.typicode.com/posts?userId=${user_id}`;

    try {
        const { data: user } = await axios(USER_URL);
        const { data: posts } = await axios(POSTS_URL);

        const combinedData = {
            ...user,
            posts:posts
        };
        return combinedData;
    } catch (e) {
        console.error("Veri çekilirken bir hata oluştu:", e.massage);
        return null;
    }
};
export default getData;