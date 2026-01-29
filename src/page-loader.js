import { loadPageHome } from "../pages/home.js";
import { loadPageLogin } from "../pages/login.js";
import { loadPageLogout } from "../pages/logout.js";
import { loadPageNav } from "../pages/navigation.js";
import { loadPageRegister } from "../pages/register.js";
import { loadPageAddMovie } from "../pages/add-movie.js"
import { loadPageMovieDetails } from "../pages/movie-details.js";
import { loadPageEditMovie } from "../pages/edit-movie.js";

const pages = {
    'nav': loadPageNav,
    'home': loadPageHome,
    'login': loadPageLogin,
    'logout': loadPageLogout,
    'register': loadPageRegister,
    'add-movie': loadPageAddMovie,
    'edit-movie': loadPageEditMovie,
    'movie-details': loadPageMovieDetails
}

export const pageLoader = (pageName, data) => {
    debugger
    pages[pageName](data);
}