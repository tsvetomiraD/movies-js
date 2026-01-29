import { renderTemplate } from "../src/render.js";
import { deleteMovie, getMovieDetails, getMovieLikes, hasUserLikedMovie, likeMovie } from "../src/request.js";
import { movieDetailsTemplate } from "../templates/movie.js";
import { main } from "../src/router.js";
import { pageLoader } from "../src/page-loader.js";

const hashes = {
    '#delete': async (movieId) => {
        let isSuccesful = await deleteMovie(movieId);
        if(isSuccesful)
            pageLoader('home');
    },
    '#edit': async (movieId) => {
        let data = await getMovieDetails(movieId);
        pageLoader('edit-movie', data);
    },
    '#like': async (movieId) => {
        let isSuccesful = await likeMovie(movieId);
        if(isSuccesful)
            pageLoader('movie-details', movieId);
    },
}

function addLogic(e){
    e.preventDefault();
    
    if(e.target.tagName !== 'A')
        return;

    let url = new URL(e.target.href);
    let hash = url.hash;

    if(url.hash !== '#delete')
        e.currentTarget.addEventListener('click', addLogic, {once: true})

    let movieId = e.currentTarget.dataset.id;
    hashes[hash](movieId);
}

export const loadPageMovieDetails = async (movieId) => {
    let data = await getMovieDetails(movieId);
    data.likes = await getMovieLikes(movieId);

    data.userHasLikedMovie = await hasUserLikedMovie(movieId);
    data.userHasLikedMovie = data.userHasLikedMovie.length === 0 ? false : true;

    let movieDetailsElement = renderTemplate(movieDetailsTemplate(data), main).querySelector('section');
    movieDetailsElement.addEventListener('click', addLogic, {once: true})
}