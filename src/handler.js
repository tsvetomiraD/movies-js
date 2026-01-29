import { logout } from "./auth.js";
import { pageLoader } from "./page-loader.js";

const INVALID_ACCESS_TOKEN_ERROR = 'Invalid access token';

export const handleError = (err) => {
    if(err.toString() === INVALID_ACCESS_TOKEN_ERROR ||err.toString() === 'Error: ' + INVALID_ACCESS_TOKEN_ERROR){
        logout();
        pageLoader('nav');
        pageLoader('login');
    }
}

export function handleResponse(res) {
    return res.json()
        .then(data => {

            if (!res.ok)
                throw new Error(data.message)

            return { email: data.email, username: data.username, _id: data._id, accessToken: data.accessToken };
        })
        .catch(err => handleError(err));
}