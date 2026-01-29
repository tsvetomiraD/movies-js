import { isUserLogged } from "../src/auth.js";
import { welcomeTemplate } from "./welcome.js";

export const homeTemplate = () => `
    ${welcomeTemplate()}

    <section id="movie-page">
        <h1 class="text-center">Movies</h1>

        ${isUserLogged() ? 
            `<section id="add-movie-button"}>
            <a href="#" class="btn btn-warning ">Add Movie</a>
            </section>`
            :
            ''
        }


        <section id="movie">
            <div class=" mt-3 ">
                <div class="row d-flex d-wrap">
                    <div class="card-deck d-flex justify-content-center">

                        <div id="movie-list">

                        </div>

                    </div>
                </div>
            </div>
        </section>
    </section>
`