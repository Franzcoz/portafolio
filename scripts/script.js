import { star } from './stars.js'
import { MouseDrag, MouseUp, inMouseCoord } from './selectrect.js';
const random = Math.random();

// Load panel (replace class after loading)

document.querySelector(".panel").addEventListener("mouseover",(ev)=>{
    ev.preventDefault();
    let panclass = document.querySelector(".panel").getAttribute("class");
    if (panclass = "panel appear") {
        document.querySelector(".panel").setAttribute("class","panel");
    }
});

document.querySelector("#panel").addEventListener("mouseleave",(ev)=>{
    ev.preventDefault();
    let pan = document.querySelector("#panel");
        pan.setAttribute("class","panel hoverout");
    setTimeout(()=>{
        pan.setAttribute("class","panel");
    },400);
});

// Wallpaper stars

document.getElementById("wallpaper").addEventListener("mousedown", (ev) => {
    ev.preventDefault();
    const stars = Math.floor(Math.random() * 2) + 1;
    for (let i = 0; i <= stars; i++) {
        star();
    }
});

// DETECT ENDING OF SLIDE DOWN ANIMATION AND ADD CLASS=d-none

const listener = (event)=>{
    let endanim = event.animationName;
    if (endanim == 'slide-d') {
        event.target.setAttribute('class', 'app d-none text-center');
    } else {
        return;
    }
};

// START APPS EXPERIMENTAL FUNCTIONALITY

const apps = document.querySelectorAll('.app');

// Evitar que el clic se propague hacia elementos cubiertos (abajo)
apps.forEach((el)=>{
    el.addEventListener('mousedown', (event) => {
        event.stopPropagation();
    });
})

const openWindow = (appwindow,btn) => {
    // If target window is closed, open
    if (appwindow.getAttribute('class').split(' ')[1] == 'd-none') {
        // Close all other windows
        document.querySelectorAll('.app').forEach((b) => {b.setAttribute('class', 'app d-none text-center p-3 px-4')});
        appwindow.setAttribute('class', 'app k-slide-up text-center');
    }
    // Else, if it is open, close it
    else if (!appwindow.getAttribute('class').split(' ').includes('d-none')) {
        appwindow.setAttribute('class', 'app k-slide-d text-center');
        appwindow.addEventListener("animationend", listener);
    }
};

const closeWindow = (app) => {
    // Close all open windows
    if (app.length) {
        for (ap of app) {
            ap.setAttribute('class', 'app d-none text-center');
        };
    } else { // Close requested app window
        app.setAttribute('class', 'app d-none text-center');
    }
};

// Opening apps from kickoff

const appbutton = document.querySelectorAll('.icon');

appbutton.forEach((btn) => {
    btn.addEventListener('click', ev => {
        ev.preventDefault();
        let btnid = ev.currentTarget.getAttribute('id');
        let targetid = btnid.split('-')[0];
        openWindow(document.querySelector(`#${targetid}`),btnid);
    });
})

// Closing apps from window close button

const closebtn = document.querySelectorAll('.close-btn');

closebtn.forEach((clse) => {
    clse.addEventListener('click', ev => {
        ev.preventDefault();
        const img = ev.currentTarget;
        // Añadir clase clicked para iniciar animación
        img.setAttribute('class', 'clicked close-btn');
        const target = ev.currentTarget.parentElement.getAttribute('target');

        setTimeout(()=> {
            /* Remover clase clicked luego de efectuado el cierre
            para que animación se ejecute cada vez que se haga clic */
            img.removeAttribute('class','clicked');
            closeWindow(document.getElementById(`${target}`));
            document.getElementById(target).getElementsByClassName('main-page')[0].setAttribute('class', 'main-page overscroll m-0 row pt-3 px-4');

            document.getElementById(target).getElementsByClassName('back-btn')[0].setAttribute('class', 'd-none back-btn')
            Object.entries(document.getElementById(target).getElementsByClassName('page')).map((el) => {
                el[1].setAttribute('class', 'page d-none m-0 pt-3 px-4');
            });
        }, 200);
    }, true);
});

let perfilCount = 0;

document.getElementById('perfilimg').addEventListener('click', ev => {
    ev.preventDefault();
    const img = ev.currentTarget;
    perfilCount++;
    img.setAttribute('class', 'clicked');
    if (perfilCount >= 4) {
        const srcimg = img.getAttribute('src').split('/')[2];
        if (srcimg == 'abeja.png') {
            img.setAttribute('src', './img/perfil.png');
        } else {
            img.setAttribute('src', './img/abeja.png');
        };
        perfilCount = 0;
    }
    setTimeout(()=> {img.removeAttribute('class', 'clicked')}, 200);
});


// Pages
// Open page
Object.entries(document.getElementsByClassName('openpage')).forEach((elem) => {
    elem[1].addEventListener('click', (ev)=>{
        ev.preventDefault();
        const parent = ev.currentTarget.getAttribute('target');
        const page = ev.currentTarget.getAttribute('id');
        document.getElementById(parent).setAttribute('class', 'main-page overscroll m-0 row pt-3 px-4 d-none')
        document.getElementById(`page-${page}`).setAttribute('class', 'page m-0 pt-3 px-4');

        const backbtn = document.getElementById(parent).parentElement.getElementsByClassName('back-btn');
        backbtn[0].setAttribute('class', 'back-btn');
    })
});

// Back page

const backbtn = document.querySelectorAll('.back-btn');

backbtn.forEach((back) => {
    back.addEventListener('click', ev => {
        ev.preventDefault();
        const img = ev.currentTarget;
        img.setAttribute('class', 'clicked back-btn');
        const target = ev.currentTarget.parentElement.getAttribute('target');
        
        Object.entries(document.getElementById(target).parentElement.getElementsByClassName('page')).map((el) => {
            el[1].setAttribute('class', 'page d-none m-0 pt-3 px-4');
        });
        
        setTimeout(()=> {
            img.setAttribute('class','d-none back-btn');
            document.getElementById(target).setAttribute('class', 'main-page overscroll m-0 row pt-3 px-4');
        }, 200);
    }, true);
});


/*
open dolphin:

openWindow(dolphin);

closing dolphin:

closeWindow(dolphin);

close all windows:

closeWindow(apps);
*/
