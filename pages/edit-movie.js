import { pageLoader } from "../src/page-loader.js";
import { renderTemplate } from "../src/render.js";
import { updateMovie } from "../src/request.js";
import { main } from "../src/router.js";
import { editMovieTemplate } from "../templates/edit-movie.js";

export const loadPageEditMovie = (data) => {
    const movieId = data._id;
    const form = renderTemplate(editMovieTemplate(data), main).querySelector('form');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        let newData = {
            title: form.title.value,
            description: form.description.value,
            img: form.img.value
        };

        await updateMovie(movieId, newData);
        form.reset();

        pageLoader('home');
    })
}