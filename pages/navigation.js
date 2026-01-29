import { nav} from "../src/router.js";
import { render, renderTemplate} from "../src/render.js";
import { navTemplate } from "../templates/navigation.js";

nav.addEventListener('click', (e) => {
    if(e.target.tagName !== 'A')
        return;

    e.preventDefault();
    let href = e.target.href;
    if(!href)
        return;

    let url = new URL(href);
    render(url.pathname);
}) 

export const loadPageNav = () => {
    renderTemplate(navTemplate(), nav);
}