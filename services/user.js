import { httpAxios } from "./httpAxios";

// login user
export async function Login({ email, password }) {
    try {
        const response = await httpAxios.post("/users/login", {
            email,
            password
        }
        );
        return response.data;
    } catch (error) {
        throw error.response?.data || new Error("Login failed");
    }
}

// register user

export async function Register({ user_name, business_name, email, password, role }) {
    try {
        const res = await httpAxios.post("/users/register", { user_name, business_name, email, password, role })
        return res.data;
    }
    catch (e) {
        console.log("error in register", e)

    }
}


// logout
export async function Logout() {
    try {
        const res = await httpAxios.post("/users/logout")
        return res.data.data
    } catch (e) {
        console.error("Error in logout:", e);
        throw e;
    }
}
// delete acc
export async function DeleteAccount(id) {
    try {
        const res = await httpAxios.delete(`/users/${id}`)
        return res.data.data
    } catch (e) {
        console.error("Error in logout:", e);
        throw e;
    }
}
// get all users
export async function getAllUsers() {
    try {
        const res = await httpAxios.get("/users")
        return res.data.data
    } catch (e) {
        console.error("Error in get all user:", e);
        throw e;
    }
}

// get single user 
export async function getSingleUser(id) {
    try {
        const res = await httpAxios.get(`/users/${id}`)
        return res.data.data
    } catch (e) {
        console.error("Error in single user", e);
        throw e;
    }
}

// // current user
// export async function getCurrentUser() {
//     try {
//         const res = await httpAxios.get("/users/me", { withCredentials: true });
//         return res.data.data;
//     } catch (err) {
//         return null; // not logged in
//     }
// }

// telegram 
export async function linkTelegram() {
    try {
        const res = await httpAxios.post("/telegram/link", {}, { withCredentials: true })
        return res.data.data.link

    } catch (e) {
        console.error("Error in telegram link", e);
        throw e
    }
}