import { generateUID } from "./modules/utils";
import { initScatter } from "./modules/decor-shapes-canvas";
import { fnv1a32 as seedify, mulberry32, getCSSVars, handleLabelText } from "./modules/utils";
import { pushCanvas, animationInit, handleResize, removeCanvas } from "./modules/bg";
import { handleTimeSpan } from "./modules/timespanner";
import { S } from "./modules/shapes";
import { importAllLucides } from "./modules/lucide-importer";
import { makeRandomAvatar } from "./modules/random-avatar";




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
    
    if (!localStorage.getItem("uuid")) { localStorage.setItem("uuid", generateUID(12, "a")) };
    handleStickers();
    handleWarning();
    bgs = document.querySelectorAll(".bg");
    handleLongImages();
    handleBg();
    handleScatters(15);
    handleTimeSpan();
    handleRandomAvatar();
    importAllLucides();
    

}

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

    })


}

function handleLongImages(){
    const imgcs = document.querySelectorAll(".content__img__wrapper");
    imgcs.forEach(el => {
        console.log("img:")
        const i = el.querySelector("img");
        console.log(i);
        console.log();
        if (i.clientHeight > i.clientWidth * 1.5) {
            i.classList.add("--wrapped");

            const expander = document.createElement("button");
            expander.classList.add("img__expander");
            expander.dataset.status = "closed";
            expander.textContent = "点这里展开图片";
           el.appendChild(expander);
           console.log(expander);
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


function prepareCanvas(el) {
    
        const c = document.createElement("canvas");
        if (getComputedStyle(el).display !== "none") {
        c.width = el.clientWidth;
        c.height = el.clientHeight;
        
    }return c
}

function handleScatters( span, shape) {
    document.querySelectorAll(".scatter").forEach((el) => {
        const e = document.createElement("div");
        e.style.cssText = [
            "position:absolute",
            "width:100%",
            "height:100%",
            "top:0",
            "left:0",
            "pointer-events:none",
            "z-index:-1"
        ].join(";");
        e.classList = "scatter__carrier"
        el.appendChild(e);
        const c = prepareCanvas(e);

        initScatter(c, el.dataset.span ?? span, shape);
        const dataurl = c.toDataURL("image/svg+xml");
        e.style.backgroundImage = ` url(${dataurl})`


    }
    );
}
 

function handleBg() {
    bgs.forEach(el => {
        c = prepareCanvas(el);
        if (c) {
            animationInit(c);
            c.classList.add("--bg__carrier");
            c.style.cssText = [
                "position:absolute",
                "top:0",
                "left:0",
                "pointer-events:none",
                "z-index:-10"
            ].join(";");
            pushCanvas(c);
            el.prepend(c);
        }
    });
    animationInit();
    console.log(bgs) 
}
function handleWarning() {

    const w = document.getElementById("warning");
    const btn = document.getElementById("saveWarning");
    const page = document.querySelector(".page");

    if (!localStorage.getItem("warned")) {
        w.classList.add("bg");
    w.style.display = "flex";

    document.getElementById('sprinkle').innerText = localStorage.getItem("uuid");
    
    handleLabelText(document);

    }



    function closeWarning() {
        const canvas = w.querySelector(".--bg__carrier");
        console.log(canvas);
        document.querySelectorAll(".filters").forEach((input) => {
            localStorage.setItem(`${input.id}`, input.checked ?? input.value);
        })
        
        w.style.opacity = "0";
        setTimeout(() => {
            removeCanvas(canvas);
            w.style.display = "none";
        }, 200);

        localStorage.setItem("warned", "true");
        page.userSelect="auto";
        
    }

    btn.addEventListener("click", closeWarning);

}

function handleRandomAvatar(){
    const users = document.querySelectorAll("label[data-uuid]");

    if(users){
    users.forEach((el)=>{
        const uuid = el.dataset.uuid;
        const span = document.createElement("div");
        console.log(span);
        span.style.display = "inline-block";
        span.style.width = "1em";
        span.style.height = "1em";
        span.style.backgroundSize = "cover";
        span.style.backgroundImage = `url(${makeRandomAvatar(uuid)})`;
        
        el.appendChild(span);
    });
}
}


let debounced = false;
window.addEventListener("resize", function () {
    if (!debounced) {
        handleResize();
        debounced = true;
        setTimeout(() => {
            debounced = false
        }, 200)
    }
})


//warning

