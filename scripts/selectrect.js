// RECTANGLE
// GET MOUSE POSITION

const wall = document.querySelector('.wallpaper');
const rectangle = document.querySelector('.selecrect');
const rectsvg = rectangle.querySelector('rect');
let inMouseX
let inMouseY
let finMouseX
let finMouseY

let inMouseCoord = { inMouseX, inMouseY }

const MouseDrag = event => {
    console.log("MouseDrag");
    event.preventDefault();
    finMouseX = event.x;
    finMouseY = event.y;
    console.log(`X: ${finMouseX}`)
    console.log(`Y: ${finMouseY}`)
    if (finMouseX < 0) {
        finMouseX = 0;
    }
    if(finMouseY < 0) {
        finMouseY = 0;
    }
    if (finMouseX > wall.clientWidth) {
        finMouseX = wall.clientWidth;
    }
    if (finMouseY > wall.clientHeight) {
        finMouseY = wall.clientHeight;
    }
    if (finMouseX-inMouseX < 0) {
        rectsvg.setAttribute('x', finMouseX);
        rectsvg.setAttribute('width', inMouseX-finMouseX)
    }
    if (finMouseY-inMouseY < 0) {
        rectsvg.setAttribute('y', finMouseY);
        rectsvg.setAttribute('height', inMouseY-finMouseY);
    }
    if (finMouseX-inMouseX >= 0) {
        rectsvg.setAttribute('x', inMouseX);
        rectsvg.setAttribute('width', finMouseX-inMouseX);
    }
    if (finMouseY-inMouseY >= 0) {
        rectsvg.setAttribute('y', inMouseY);
        rectsvg.setAttribute('height', finMouseY-inMouseY);
    }
};

const MouseUp = event => {
    console.log("MouseUp");
    event.preventDefault();
    rectangle.setAttribute('class', 'selecrect closed');
    rectsvg.setAttribute('x', "0");
    rectsvg.setAttribute('y', "0");
    rectsvg.setAttribute('width', "0");
    rectsvg.setAttribute('height', "0");
    document.removeEventListener('mousemove', MouseDrag);
    document.removeEventListener('mouseup', MouseUp);
};

document.addEventListener("mousedown", (event) => {
    event.preventDefault();
    if (event.button == 2) {
        if (event.buttons == 3) {
            MouseUp(event);
            return
        }
        console.log('right click')
        return
    }
    inMouseX = event.x;
    inMouseY = event.y;
    rectsvg.setAttribute('x', inMouseX);
    rectsvg.setAttribute('y', inMouseY);
    rectangle.setAttribute('class', 'selecrect open')
    // While mouse is moving
    document.addEventListener("mousemove", MouseDrag);
    document.addEventListener("mouseup", MouseUp);
});


export { MouseDrag, MouseUp, inMouseCoord }