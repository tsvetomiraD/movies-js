import { getUserId, isUserLogged } from "../src/auth.js";

export const movieDetailsTemplate = (data) => `
    <section id="movie-example" data-id="${data._id}">
        <div class="container">
            <div class="row bg-light text-dark">
                <h1>Movie title: ${data.title}</h1>

                <div class="col-md-8">
                    <img class="img-thumbnail" src="${data.img || ''}"
                        alt="Movie">
                </div>
                <div class="col-md-4 text-center">
                    <h3 class="my-3 ">Movie Description</h3>
                    <p>${data.description}</p>
                    ${isUserLogged() ? 
                        getUserId() === data._ownerId ?
                            `
                            <a class="btn btn-danger" href="#delete">Delete</a>
                            <a class="btn btn-warning" href="#edit">Edit</a>
                            `
                            :
                            data.userHasLikedMovie ? 
                                `<span class="enrolled-span" style="background-color:green">Liked ${data.likes || 0}</span>`
                                :
                                `<a class="btn btn-primary" href="#like">Like</a>` 
                        :
                        `<span class="enrolled-span" style="background-color:gray">Likes ${data.likes || 0}</span>` 
                    }
                    
                </div>
            </div>
        </div>
    </section>
`;

export const movieTemplate = (data) => `
    <div class="card mb-4">
        <img class="card-img-top" src="${data.img || ''}"
            alt="Card image cap" width="400">
        <div class="card-body">
            <h4 class="card-title">${data.title}</h4>
        </div>
        <div class="card-footer">
            <a href="#" data-id="${data._id}">
                <button type="button" class="btn btn-info">Details</button>
            </a>
        </div>
    </div>
`;