import { pageLoader } from "../src/page-loader.js";
import { processFormData } from "../src/process-form-data.js";
import { renderTemplate } from "../src/render.js"
import { postNewMovie } from "../src/request.js";
import { main } from "../src/router.js"
import { addMovieTemplate } from "../templates/add-movie.js"

export const loadPageAddMovie = () => {
    let addMovieElement = renderTemplate(addMovieTemplate(), main);
    let form = addMovieElement.querySelector('form');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        let formData = new FormData(form);
        
        let data = processFormData(formData)
        if(!data)
            return;

        await postNewMovie(data);
        form.reset();
        pageLoader('home');
    })
}