import { httpAxios } from "./httpAxios";

// login user
export async function Login({ email, password }) {
    try {
        const response = await httpAxios.post("/users/login", {
            email,
            password
        }, { withCredentials: true }
        );
        return response.data;
    } catch (error) {
        console.error("Error in login:", error);
    }
}

// register user

export async function Register(userData) {
    try {
        const res = await httpAxios.post("/users/register", userData)
        return res.data;
    }
    catch (e) {
        console.log("error in register", e)

    }
}