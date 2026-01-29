import { main } from "../src/router.js";
import { renderTemplate } from "../src/render.js";
import { loginTemplate } from "../templates/login.js";
import { getFormData } from "../src/process-form-data.js";
import { login } from "../src/auth.js";
import { pageLoader } from "../src/page-loader.js";

export const loadPageLogin = () => {
    renderTemplate(loginTemplate(), main);
    const form = main.querySelector('form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
    
        let formData = new FormData(e.target);
        let data = getFormData(formData);
    
        if(!await login(data))
            return;
    
        pageLoader('nav');
        pageLoader('home');
    })
}

