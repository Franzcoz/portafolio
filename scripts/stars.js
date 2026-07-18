// Falling stars

const wrapper = document.querySelector('.starWrapper');
function star() {
    const star = document.createElement('div');
    let initX = Math.floor((Math.random()*10)*10);
    let DURATION1 = ((Math.floor(Math.random()*6))*1000) + 10000;
    let DURATION2 = ((Math.floor(Math.random()*16)*10)*10) + 1000;
    /* star.classList.add('starry'); */
    star.classList.add('flower');
    star.setAttribute('aria-hidden', 'true');
    star.style.left = initX + '%';
    star.style.animationDuration = `${DURATION1}ms, 4000ms, ${DURATION2}ms`;
    /* star.innerText = '⭐'; */
    star.innerText = '🌺';
    wrapper.appendChild(star);

    window.setTimeout(()=>{star.remove()},DURATION1 + 200);
};

export { star }