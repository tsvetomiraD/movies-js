import { homeTemplate } from "../templates/home.js"
import { renderTemplate } from "../src/render.js"
import { main } from "../src/router.js"
import { pageLoader } from "../src/page-loader.js"
import { getAllMovies } from "../src/request.js"
import { movieTemplate } from "../templates/movie.js"
import { loadPageMovieDetails } from "./movie-details.js"

export const loadPageHome = async () => {
    renderTemplate(homeTemplate(), main);
    
    const movieList = document.getElementById('movie-list');
    const movies = await getAllMovies();
    if(!movies)
        renderTemplate('No movies found.', movieList);
    else
        renderTemplate(movies.slice(0,7).map(m => movieTemplate(m)).join('') || 'No movies found.', movieList)

    main.querySelector('#add-movie-button a').addEventListener('click', (e) => {
        e.preventDefault();
        pageLoader('add-movie');
    })

    main.querySelector('#movie-page > #movie').addEventListener('click', async (e) => {
        if(e.target.tagName !== 'BUTTON')
            return;

        e.preventDefault();

        let movieId = e.target.parentElement.dataset.id;
        loadPageMovieDetails(movieId);
    })
}