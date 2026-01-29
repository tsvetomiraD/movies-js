import { logout } from "../src/auth.js";
import { pageLoader } from "../src/page-loader.js";

export const loadPageLogout = () => {
    logout();
    pageLoader('nav');
    pageLoader('home');
}