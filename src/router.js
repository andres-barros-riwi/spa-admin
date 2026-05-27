import Admin from "./pages/admin";
import Login from "./pages/login";

const routes = {
    '/': Login,
    '/admin': Admin
}

export function router() {
    
    let path = window.location.pathname;
    
    const userAuth = localStorage.getItem('user');
    if(path === '/'){
        if(userAuth){
            path = '/admin'
            history.pushState(null, null, path);
        }
    }

    if(path === '/admin'){

        if(!userAuth){
            path = '/'
            history.pushState(null, null, path);
        }
    }

    const page = routes[path] || (() => '<h1>404</h1>');

    document.getElementById('app').innerHTML = page.render();

    page.mounted();
}