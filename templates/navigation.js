import { isUserLogged, getUserEmail } from "../src/auth.js"

export const navTemplate = () => `
    <a class="navbar-brand text-light" href="/home">Movies</a>
    <ul class="navbar-nav ml-auto ">
        ${isUserLogged() ? `
            <li class="nav-item">
                <a class="nav-link">Welcome, ${getUserEmail() || 'email'}</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="/logout">Logout</a>
            </li>
        ` : `
            <li class="nav-item">
                <a class="nav-link" href="/login">Login</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="/register">Register</a>
            </li>
        `}
    </ul>
`