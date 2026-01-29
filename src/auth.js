import { handleError, handleResponse } from "./handler.js";

const baseUrl = 'http://localhost:3030';

function authenticate(data, isRegistring = false){
    let options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    }

    let url = `${baseUrl}/users${isRegistring ? '/register' : '/login'}`

    return fetch(url, options)
        .then(res => handleResponse(res))
        .catch(err => handleError(err));
}

export async function login(data){
    data = await authenticate(data);

    if(!data)
        return false;

    sessionStorage.setItem('user', JSON.stringify(data));
    return true;
}

export async function register(data){
    if(!data.email || !data.password || (data.password !== data.repeatPassword))
        return handleError('Fields should not be empty! Password and Confirm Password must match!');

    data = await authenticate(data, true)

    if(!data)
        return false;

    sessionStorage.setItem('user', JSON.stringify(data));
    return true;
}

export function logout(){
    sessionStorage.removeItem('user');
}

export function isUserLogged(){
    return getUser() ? true : false;
}

export function getUser() {
    return sessionStorage.getItem('user');
}

export function getUserToken(){
    let user = getUser();

    if(!user)
        return undefined;

    return JSON.parse(user).accessToken;
}

export function getUserId(){
    let user = getUser();

    if(!user)
        return undefined;

    return JSON.parse(user)._id;
}

export function getUserEmail(){
    let user = getUser();

    if(!user)
        return undefined;

    return JSON.parse(user).email;
}

export function isUserAdmin(){
    let user = getUser();

    return JSON.parse(user).role == 'admin' ? true : false;
}