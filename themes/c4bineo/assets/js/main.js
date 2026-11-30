import { generateUID } from "./modules/utils";
import { tintSVG } from "./modules/svg";
import { drawPoints } from "./modules/decor-shapes";
import { createBitmap } from "./modules/decor-shapes-canvas";

document.addEventListener('DOMContentLoaded', () => {
    init();
});

async function init() {

    function watchBodySize() {
        document.body.style.setProperty('--w', document.body.clientWidth / 2);
        document.body.style.setProperty('--h', document.body.clientHeight / 2);
    }

    function watchLightPosition(e, elements, timestamp) {
        elements.forEach(el => {
            const { clientX: x, clientY: y } = e;
            const { top: t, left: l, width: w, height: h } = el.getBoundingClientRect();
            el.style.setProperty('--posX', x - l - w / 2);
            el.style.setProperty('--posY', y - t - h / 2);
        })
    }

    watchBodySize();
    createBitmap();

    const glossies = document.querySelectorAll(".glossy");
    let glossyWrappers = [];
    glossies.forEach(el => {
        const wrapper = document.createElement('div');
        wrapper.classList.add('glossy-wrapper');
        el.appendChild(wrapper);
        glossyWrappers.push(wrapper);
    })
    window.addEventListener("resize", watchBodySize);
    document.body.addEventListener("pointermove", e => {
        window.requestAnimationFrame((timestamp) => watchLightPosition(e, glossyWrappers, timestamp))
    });

    await SVGInject(document.querySelectorAll('.injectable'));
    const svgs = document.querySelectorAll('svg');
    console.log(svgs)
    svgs.forEach((el) => {
        const svgStyle = el.querySelector('style');
        const c = [];
        svgStyle.textContent.matchAll(/\.([^0-9]\S*)\s*[\,,{]/g).forEach(e => {
            c.push(e[1]);
        });
        const uuid = "c" + generateUID(6, 'a');
        const classes = c.filter((item, index) => c.indexOf(item) === index); // 去重

        classes.forEach(cls => {
            el.innerHTML = el.innerHTML.replaceAll(cls, `${uuid}-${cls}`);
        });

        tintSVG(el, "var(--bg-color)", "var(--bg-color)");
    })


    document.querySelectorAll(".scatter").forEach(drawPoints);
}