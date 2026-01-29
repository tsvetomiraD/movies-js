import { main } from "../src/router.js";
import { renderTemplate } from "../src/render.js";
import { registerTemplate } from "../templates/register.js";
import { register } from "../src/auth.js";
import { getFormData } from "../src/process-form-data.js"
import { pageLoader } from "../src/page-loader.js"

export const loadPageRegister = () => {
    renderTemplate(registerTemplate(), main);
    const form = main.querySelector('form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
    
        let formData = new FormData(e.target);
        let data = getFormData(formData);
    
        if(!await register(data))
            return;
    
        pageLoader('nav');
        pageLoader('home');
    })
}

