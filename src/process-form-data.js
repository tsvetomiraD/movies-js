import { handleError } from "./handler.js";

export const processFormData = (formData) => {
    let data = getFormData(formData);
    let isDataVerified = verifyFormData(data);
    if (!isDataVerified) {
        handleError('Please don\'t leave any input fields empty');
        return false;
    }
    return data;
}

export const getFormData = (formData) => {
    const template = document.createElement('template');

    let data = {};

    for (let [key] of formData.entries()) {
        template.innerHTML = formData.get(key)
        data[key] = template.content.textContent;
    }

    return data;
}

const verifyFormData = (data) => {
    for (let field in data) {
        if (!data[field]) {
            return false;
        }
    }

    return true;
}