import { getUserId, getUserToken } from "./auth.js";
import { handleError, handleResponse } from "./handler.js";
import { pageLoader } from "./page-loader.js";

const baseUrl = 'http://localhost:3030';

export const getAllMovies = () => {
    return fetch(`${baseUrl}/data/movies`)
        .then(res => {
            if(!res.ok)
                return false;

            return res.json();
        })
        .then(data => Object.values(data) || 'No movies found')
        .catch(err => handleError(err));
}

export const postNewMovie = (data) => {
    if(!data)
        return false;

    let options = {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            'X-Authorization': getUserToken()
        }, 
        body: JSON.stringify(data)
    }

    fetch(`${baseUrl}/data/movies`, options)
        .then(res => handleResponse(res))
        .catch(err => handleError(err));
}

export const putMovie = (data, movieId) => {
    let options = {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            'X-Authorization': getUserToken()
        }, 
        body: JSON.stringify(data)
    }

    fetch(`${baseUrl}/data/movies/${movieId}`, options)
        .then(res => handleResponse(res))
        .catch(err => handleError(err));
}

export const deleteMovie = (movieId) => {
    let options = {
        method: 'DELETE',
        headers: {
            'X-Authorization': getUserToken()
        }
    }

    return fetch(`${baseUrl}/data/movies/${movieId}`, options)
        .then(async res => {
            let data = await res.json()
            
            if(!res.ok)
                return handleError(data.message);

            return res.ok
        })
        .catch(err => handleError(err));
}

export const updateMovie = (movieId, data) => {
    let options = {
        method: 'PUT',
        headers: {
            'content-type': 'application/json',
            'X-Authorization': getUserToken()
        },
        body: JSON.stringify(data)
    }

    fetch(`${baseUrl}/data/movies/${movieId}`, options)
        .then(res => handleResponse(res))
        .catch(err => handleError(err));
}

export const likeMovie = (movieId) => {
    let options = {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            'X-Authorization': getUserToken()
        },
        body: JSON.stringify({movieId})
    }

    return fetch(`${baseUrl}/data/likes`, options)
        .then(async res => {
            let data = await res.json()
            
            if(!res.ok)
                return handleError(data.message);

            return res.ok
        })
        .catch(err => false);
}

export const getMovieDetails = (movieId) => {
    return fetch(`${baseUrl}/data/movies/${movieId}`)
        .then(res => res.json())
        .catch(err => handleError(err));
}

const likesUrl = `${baseUrl}/data/likes`;

export const getMovieLikes = (movieId) => {
    return fetch(`${likesUrl}/?where=movieId%3D%22${movieId}%22&distinct=_ownerId&count`)
        .then(res => res.json())
        .catch(err => handleError(err))
}

export const hasUserLikedMovie = (movieId) => {
    return fetch(`${likesUrl}/?where=movieId%3D%22${movieId}%22%20and%20_ownerId%3D%22${getUserId()}%22`)
        .then(res => res.json())
        .catch(err => handleError(err))
}