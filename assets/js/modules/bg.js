import { mulberry32, fnv1a32, getUUID } from "./utils";
import { S } from "./shapes";

// var w;
// var h;


// var wTexture;
// var hTexture;
// var vx = 0.1;
// var vy = 0.1;
// var xp;
// var yp;

// var maxSize = 10;
// var span = 80;
// var ctx; //canvas context
// let raf;
// ctx = canvas.getContext("2d");
//     w = canvas.width;
//     h = canvas.height;
//     initDraw();
//     raf = requestAnimationFrame(draw);
//     xp = vx>=0?0:1;
//     yp = vy>=0?0:1;
var bgs = [];
const ratio = window.devicePixelRatio;

export function pushCanvas(canvas) {


    const c = {
        c: canvas,
        ctx: canvas.getContext("2d"),
        w: canvas.width,
        h: canvas.height,
        x: 0,
        y: 0,
        vx: 0.5,
        vy: 0.5,
        span: 60,
        maxSize: 15,
        wTexture: undefined,
        hTexture: undefined,
        raf: undefined,
        bgImg: undefined,
    }
    bgs.push(c);
}


export async function animationInit() {
    bgs.forEach(initDraw)

}

function drawRow(bg, x, y, diff) {
    const seed = fnv1a32(getUUID() + diff);
    const rand = mulberry32(seed);

    bg.ctx.fillStyle = "#ffffff08"
    bg.ctx.strokeStyle = "#fff2"

    const maxSize = bg.maxSize ;
    const span = bg.span;
    for (let i = 0; i < Math.ceil((bg.w - x) / span); i++) {


        bg.ctx.translate(i * span + x - maxSize / 2, y - maxSize / 2);
        bg.ctx.rotate((rand() - 0.5) * Math.PI / 2);
        bg.ctx.beginPath()
        const size = Math.floor(rand() * maxSize) + maxSize / 4;
        const s = Math.floor(rand() * 3);
        switch (s) {
            case (0):
                S.dot(bg.ctx, size / 2);
                break;
            case (1):
                S.square(bg.ctx, size);
                break;
            case (2):
                S.star(bg.ctx, Math.floor(rand() * 5 + 4), size / 2, size);
                break;
            default:
                console.log("-3-");

        }
        bg.ctx.fill();
        bg.ctx.stroke();
        bg.ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

}



async function initDraw(bg) {



    const bgnow = bg;
    bgnow.ctx.clearRect(0, 0, bg.w, bg.h);
    bgnow.c.style.width = `${bg.w }px`;
    bgnow.c.style.height = `${bg.h }px`;

    const span = bgnow.span;
    bgnow.wTexture = Math.floor(bgnow.w / span) * span;
    bgnow.hTexture = Math.floor(bgnow.h / span) * span;
    for (let i = 0; i < Math.floor(bgnow.h / span); i++) {
        drawRow(bg, span * 0.5, span * (0.5 + i), i);
    }


    bgnow.bgImg = await createImageBitmap(bgnow.ctx.getImageData(0, 0, bgnow.wTexture, bgnow.hTexture));
    bgnow.ctx.font = "50px serif";
    bgnow.ctx.drawImage(bgnow.bgImg, 0, 0);
    const dx = bgnow.vx >= 0 ? 1 : -1;
    const dy = bgnow.vy >= 0 ? 1 : -1;
    if (bg.raf) { cancelAnimationFrame(bg.raf) };
    bgnow.raf = requestAnimationFrame((timestamp, bg, directionx, directiony) => draw(timestamp, bgnow, dx, dy));
}


function draw(f, bg, directionx, directiony) { // framecount
    const bgnow = bg;

    const anowx = bgnow.x;
    const anowy = bgnow.y;

    const dx = directionx;
    const dy = directiony;
    bgnow.ctx.clearRect(0, 0, bgnow.w, bgnow.h);
    bgnow.ctx.drawImage(bgnow.bgImg, bgnow.wTexture - anowx, bgnow.hTexture - anowy, anowx, anowy, 0, 0, anowx, anowy);
    bgnow.ctx.drawImage(bgnow.bgImg, 0, bgnow.hTexture - anowy, bgnow.w - anowx, anowy, anowx, 0, bgnow.w - anowx, anowy);
    bgnow.ctx.drawImage(bgnow.bgImg, bgnow.wTexture - anowx, 0, anowx, bgnow.h - anowy, 0, anowy, anowx, bgnow.h - anowy);
    bgnow.ctx.drawImage(bgnow.bgImg, 0, 0, bgnow.w - anowx, bgnow.h - anowy, anowx, anowy, bgnow.w - anowx, bgnow.h - anowy);

    bgnow.x = (bgnow.x + bgnow.vx) % bgnow.wTexture;
    bgnow.y = (bgnow.y + bgnow.vy) % bgnow.hTexture;


    bgnow.raf = requestAnimationFrame((timestamp, bgdraw, directionx, directiony) => draw(timestamp, bgnow, dx, dy));
}


export function handleResize() {
    bgs.forEach((el) => {
        const parentw = el.c.parentNode.clientWidth;
        const parenth = el.c.parentNode.clientHeight;
        el.w = parentw;
        el.h = parenth ;
        el.c.width = parentw ;
        el.c.height = parenth;
        cancelAnimationFrame(el.raf);
    })
    animationInit();
}

export function removeCanvas(canvas) {
    for (let i = 0; i < bgs.length; i++) {
        if (bgs[i].c == canvas) {
            cancelAnimationFrame(bgs[i].raf);
            bgs.splice(i, 1);
            canvas.remove();
            break;
        }
    }
    animationInit();
}