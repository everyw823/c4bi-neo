import { generateUID } from "./modules/utils";
import { tintSVG } from "./modules/svg";
import { initScatter } from "./modules/decor-shapes-canvas";
import { fnv1a32 as seedify, mulberry32, getCSSVars } from "./modules/utils";
import { animationInit, clearBg } from "./modules/bg";
import { handleTimeSpan } from "./modules/timespanner";
import { S } from "./modules/shapes";

function rand(seed) { return mulberry32(seed)() };

document.addEventListener('DOMContentLoaded', () => {
    init();
});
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

async function handleSVG() {
    await SVGInject(document.querySelectorAll('.injectable'));
    const svgs = document.querySelectorAll('svg:has(style)');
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


}

function handleStickers() {

    const imgs = document.querySelectorAll(".content__img__wrapper");

    imgs.forEach(el => {

        const stickers = el.querySelectorAll(".sticker");
        stickers.forEach(elem => {
            seed = seedify(elem.dataset.seed);
            const stickto = Math.floor(Math.random() * 4);
            elem.style.transform = `translate(-50%,-50%) rotate(${90 * (Math.random() - .5)}deg)`
            elem.style.top = `${(stickto % 2 ? rand(seed) : stickto / 2) * 100}%`;
            elem.style.left = `${(stickto % 2 ? (stickto - 1) / 2 : rand(seed)) * 100}% `;
        })
    })
}


function prepareCanvas(el, callback) {
    const e = document.createElement("div");
    e.style.cssText = [
        "position:absolute",
        "width:100%",
        "height:100%",
        "top:0",
        "left:0",
        "pointer-events:none"
    ].join(";");
    const c = document.createElement("canvas");
    c.width = el.clientWidth;
    c.height = el.clientHeight;
    callback(c, e);
    return {
        c: c,
        e: e
    }
}
function handleScatters(selector, span, shape) {
    document.querySelectorAll(selector).forEach((el) => {
        prepareCanvas(el, (c, e) => {
            initScatter(c, el.dataset.span ?? span, shape);
            const dataurl = c.toDataURL("image/svg+xml");
            e.style.backgroundImage = ` url(${dataurl})`
            el.prepend(e);
        })

    }
    );
}

function handleBg() {
    const body = document.body;
    prepareCanvas(body, (c, e) => {
        animationInit(c);
        c.style.cssText = [
            "position:absolute",
            "top:0",
            "left:0",
            "pointer-events:none",
            "z-index:-10"
        ].join(";");
        body.prepend(c);
    })
}

async function init() {

    watchBodySize();

    await handleSVG();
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

    css = getCSSVars();
    handleScatters(".scatter", 20);
    if (!localStorage.getItem("uuid")) { localStorage.setItem("uuid", generateUID(12, "a")) };
    handleStickers();
    handleBg();
    handleTimeSpan();


}

window.addEventListener("load", function () {

    const imgcs = document.querySelectorAll(".content__img__wrapper");
    imgcs.forEach(el => {
        console.log("img:")
        const i = el.querySelector("img");
        if (i.clientHeight > i.clientWidth * 1.5) {
            i.classList.add("--wrapped");
            el.insertAdjacentHTML('beforeEnd', `<div data-status="closed" class="text-center expander border-dotted border-4 text-secondary-500 bg-secondary-50 dark:bg-secondary-900 border-secondary-200 hover:bg-secondary-100 hover:dark:bg-secondary-800 dark:border-secondary-600 h-12 p-2 w-full">点这里展开图片</div>`);

            const expander = el.querySelector(".expander");

            expander.addEventListener("click", () => {
                if (expander.getAttribute("data-status") === "closed") {
                    i.classList.remove("--wrapped");
                    expander.setAttribute("data-status", "opened");
                    expander.innerText = "点这里收起图片";

                } else {
                    i.classList.add("--wrapped");
                    expander.setAttribute("data-status", "closed");
                    expander.innerText = "点这里展开图片";
                }
                window.scrollTo(0, i.offsetTop);
            })
        }
    })
});

let debounced = false;
window.addEventListener("resize", function () {
    if (!debounced) {
        clearBg();
        handleBg();
        debounced = true;

        setTimeout(() => {
            debounced = false
        }, 200)
    }
})