import { routes } from "./router.js";

export function render (pathName) {
    routes[pathName]();
}

export const renderTemplate = (html, element = document.createElement('template')) => {
    element.innerHTML = html;
    return element.content || element;
}