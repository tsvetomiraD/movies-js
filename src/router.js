import { pageLoader } from "./page-loader.js";

export const main = document.getElementById('root');
export const nav = document.getElementById('nav');

export const routes = {
    '/home': () => pageLoader('home'),
    '/logout': () => pageLoader('logout'),
    '/login': () => pageLoader('login'),
    '/register': () => pageLoader('register'),
}