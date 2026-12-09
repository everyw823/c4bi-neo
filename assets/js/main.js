import { generateUID } from "./modules/utils";
import { initScatter } from "./modules/decor-shapes-canvas";
import { fnv1a32 as seedify, mulberry32, getCSSVars, isNeizhi } from "./modules/utils";
import { pushCanvas, animationInit, handleResize, removeCanvas } from "./modules/bg";
import { handleTimespan, parseTimespan } from "./modules/utils";
import { S } from "./modules/shapes";
import { importAllLucides } from "./modules/lucide-importer";
import { makeRandomAvatar } from "./modules/random-avatar";
import { initGuestBook } from "./modules/guestbook";


const ratio = window.devicePixelRatio;


async function init() {

    handleNeizhi();

    watchBodySize();

    await handleSVG();

    // const glossies = document.querySelectorAll(".glossy");
    // let glossyWrappers = [];
    // glossies.forEach(el => {
    //     const wrapper = document.createElement('div');
    //     wrapper.classList.add('glossy-wrapper');
    //     el.appendChild(wrapper);
    //     glossyWrappers.push(wrapper);
    // })
    // window.addEventListener("resize", watchBodySize);
    // document.body.addEventListener("pointermove", e => {
    //     window.requestAnimationFrame((timestamp) => watchLightPosition(e, glossyWrappers, timestamp))
    // });


    css = getCSSVars();


    if (!localStorage.getItem("uuid")) { localStorage.setItem("uuid", generateUID(12, "a")) };
    handleStickers();
    handleWarning();

    handleLongImages();
    handleMinorEffects();


    handleTimespan();
    handleRandomAvatar();

    handleScatters(16);
    handleBg();

    handleGuestBook();

    const timer = document.querySelectorAll('.timer');
    timer.forEach(timer => {
        const mark = timer.querySelector('.timer-mark');
        const display = timer.querySelector('.timer-display');
        UpdateTimerDisplay(new Date(mark.getAttribute('datetime')), new Date(), display);
        setInterval(() => UpdateTimerDisplay(new Date(mark.getAttribute('datetime')), new Date(), display), 1000);
    });

    
    const shareButton = document.getElementById("shareButton");
    if (shareButton) {
        if (isNeizhi()) {
            shareButton.style.display = "none";
        } else {
            shareButton.addEventListener("click", () => {
                navigator.share({
                    title: '在四只柜子里翻箱倒柜',
                    text: document.title,
                    url: document.URL,
                })
            })
        }
    }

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

  function UpdateTimerDisplay(Date, DatePrior, display) {
        const timeString =parseTimespan(DatePrior, Date);
        display.innerHTML = timeString.trim();
    }

// function watchLightPosition(e, elements, timestamp) {
//     elements.forEach(el => {
//         const { clientX: x, clientY: y } = e;
//         const { top: t, left: l, width: w, height: h } = el.getBoundingClientRect();
//         el.style.setProperty('--posX', x - l - w / 2);
//         el.style.setProperty('--posY', y - t - h / 2);
//     })
// }

function handleNeizhi() {

    const neizhi = document.getElementById("neizhi");
    if (isNeizhi() && !localStorage.getItem("neizhiWarned")) {
        neizhi.style.display = "block";
        setTimeout(() => {

            neizhi.style.transform = "scale(1) translateY(0) translateX(0)";
        }, 200);
        setTimeout(() => {

            neizhi.style.transform = "scale(0.5) translateY(-150%) translateX(150%)";
            setTimeout(() => {
                neizhi.style.display = "none";
            }, 500);
        }, 4000);

        localStorage.setItem("neizhiWarned", "true");

    }
}

function handleMinorEffects() {

    const effects = [
        {
            name: "tweak",
            class: ".tweak",
            eff: "rotate({{range}}deg)"
        },
        {
            name: "diffuse",
            class: ".diffuse",
            eff: "translate({{range}}px,{{range}}px)"
        }
    ]

    effects.forEach(effect => {
        const effected = document.querySelectorAll(effect.class);


        effected.forEach((el) => {
            const range = el.getAttribute(`data-${effect.name}`) ?? 4;
            const effectString = effect.eff.replaceAll("{{range}}", `${Math.random().toFixed(2) * range - range / 2}`);
            el.style.transform += effectString;
        })
    })


}

async function handleSVG() {
    await SVGInject(document.querySelectorAll('.injectable'));
    const svgs = document.querySelectorAll('svg .injectable')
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

function handleLongImages() {
    const imgcs = document.querySelectorAll(".content__img__wrapper");
    imgcs.forEach(el => {
        const i = el.querySelector("img");
        if (i.clientHeight > i.clientWidth * 1.5) {
            i.classList.add("--wrapped");

            const expander = document.createElement("button");
            expander.classList.add("img__expander");
            expander.dataset.status = "closed";
            expander.textContent = "点这里展开图片";
            el.appendChild(expander);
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

    const imgs = document.querySelectorAll(".--stickered");

    imgs.forEach(el => {

        const stickers = el.querySelectorAll(".sticker");
        stickers.forEach(elem => {
            const stickto = Math.floor(Math.random() * 4);
            elem.style.transform = `translate(-50%,-50%) rotate(${90 * (Math.random() - .5)}deg)`
            elem.style.top = `${(stickto % 2 ? Math.random() : stickto / 2) * 100}%`;
            elem.style.left = `${(stickto % 2 ? (stickto - 1) / 2 : Math.random()) * 100}% `;
        })
    })
}


function prepareCanvas(el) {

    if (el.style.display !== "none") {
        const c = document.createElement("canvas");
        c.width = el.clientWidth;
        c.height = el.clientHeight;
        return c
    }
}


async function handleGuestBook() {
    var isGuestbook = await initGuestBook();
    if (isGuestbook) { handleScatters(12, undefined, "#gbDisplay") };

}
function handleScatters(span, shape, scope) {
    const s = scope ? document.querySelector(scope) : document;
    s.querySelectorAll(".scatter").forEach((el) => {
        const e = document.createElement("div");
        e.style.cssText = [
            "position:absolute",
            "width:100%",
            "height:100%",
            "top:0",
            "left:0",
            "pointer-events:none",
            "z-index:-1",
            "background-size:cover"
        ].join(";");
        e.classList = "scatter__carrier"
        el.appendChild(e);
        const c = prepareCanvas(e);
        c.width = el.clientWidth * ratio;
        c.height = el.clientHeight * ratio;
        // c.toDataURL("image/svg+xml");
        initScatter(c, el.dataset.span ?? span, shape);
        c.toBlob((blob => {
            if (blob) {
                const dataurl = URL.createObjectURL(blob);
                e.style.backgroundImage = ` url(${dataurl})`
            }
        }))
    }
    );
}


function handleBg() {
    bgs = document.querySelectorAll(".bg");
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
}
function handleWarning() {

    const w = document.getElementById("warning");
    const btn = document.getElementById("saveWarning");
    const page = document.querySelector(".page");

    const pendings = document.querySelectorAll(".bg--pending");

    if (!localStorage.getItem("warned")) {
        w.classList.add("bg");
        w.style.display = "flex";
        document.getElementById('sprinkle').innerText = localStorage.getItem("uuid");
        handleLabelText("warningLabel");
    } else {
        pendings.forEach((elem) => {
            elem.classList.remove("bg--pending");
            elem.classList.add("bg");
        })

    }

    function handleLabelText(data, scope) {

        const labelTexts = JSON.parse(document.getElementById(data).textContent);
        const labels = document.querySelectorAll("label[for]");


        labels.forEach((el) => {
            const span = el.querySelector("span");
            const input = el.querySelector("input");

            if (input.getAttribute("type") == "range") {

                switch (labelTexts[el.id]["type"]) {
                    case ("single"):

                        input.addEventListener("input", (e) => {
                            span.innerText = labelTexts[el.id]["data"][input.value];
                        })
                        break;
                    default:
                        break;
                }
            }

        })
    }



    function closeWarning() {
        const canvas = w.querySelector(".--bg__carrier");
        const card = w.querySelector(".warning__wrapper");

        document.querySelectorAll(".filters").forEach((input) => {
            localStorage.setItem(`${input.id}`, input.checked ?? input.value);
        })
        card.style.transform = "rotate(720deg) scale(0)";

        setTimeout(() => {
            canvas.style.opacity = "0";
            
            setTimeout(() => {
                 removeCanvas(canvas);
                w.style.display = "none";
                pendings.forEach((elem) => {
                    elem.classList.remove("bg--pending");
                    elem.classList.add("bg");

                })
               
                handleBg();
                localStorage.setItem("warned", "true");
                page.userSelect = "auto";
            },1000)

        }, 500);


    }

    btn.addEventListener("click", closeWarning);

}

function handleRandomAvatar() {
    const users = document.querySelectorAll("label[data-uuid]");

    if (users) {
        users.forEach((el) => {
            const uuid = el.dataset.uuid;
            const span = document.createElement("div");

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

