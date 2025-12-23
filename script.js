/*------------------------------
Vars
------------------------------*/
const $svg = document.querySelector('#svg');
const $path = document.querySelector('#path');
const win = {
  w: window.innerWidth,
  h: window.innerHeight
};
const leftTop = {
  x: 0,
  y: 0
};
const midTop = {
  x: win.w / 2,
  y: 0
};
const rightTop = {
  x: win.w,
  y: 0
};
let d = '';
let active = false;

/*------------------------------
Animate
------------------------------*/
const animate = () => {
  d = `
    M ${win.w}, 0
    L 0, 0
    L ${leftTop.x} ${leftTop.y}
    Q ${midTop.x} ${midTop.y}
    ${rightTop.x} ${rightTop.y}
    `;

  $path.setAttribute('d', d);
  requestAnimationFrame(animate);
};
animate();

/*------------------------------
Animate
------------------------------*/
document.body.addEventListener('click', () => {
  active = !active;

  gsap.to([leftTop, rightTop], {
    y: active ? win.h : 0,
    ease: 'power3.out'
  });

  gsap.to(midTop, {
    y: active ? win.h : 0,
    ease: 'power3.out',
    delay: 0.1
  });
});

/*------------------------------
Resize
------------------------------*/
const handleResize = () => {
  win.w = window.innerWidth;
  win.h = window.innerHeight;
  $svg.setAttribute('width', win.w);
  $svg.setAttribute('height', win.h);
  midTop.x = win.w / 2;
  rightTop.x = win.w;
};
handleResize();
window.addEventListener('resize', handleResize);
