import { mulberry32, fnv1a32, generateUID } from "./utils";
import { S } from "./shapes";
var s = []; //shapes
var c;
var ctx; //canvas context
var w;
var h;
var wTexture;
var hTexture;
var vx = 1;
var vy = -1;
var xp;
var yp;

var maxSize = 10;
var span = 80;

let raf;




export async function animationInit(canvas) {
    c = canvas;
    ctx = canvas.getContext("2d");
    w = canvas.width;
    h = canvas.height;
    initDraw();
    raf = requestAnimationFrame(draw);

    xp = vx>=0?0:1;
    yp = vy>=0?0:1;

}

function drawRow(x, y) {
    ctx.fillStyle = "#ffffff08"
    ctx.strokeStyle = "#fff2"
    for (let i = 0; i < Math.ceil((w - x) / span); i++) {
        ctx.translate(i * span + x - maxSize / 2, y - maxSize / 2);
        ctx.rotate((Math.random() - 0.5) * Math.PI / 2);
        ctx.beginPath()
        const size = Math.floor(Math.random() * maxSize) + maxSize / 4;
        S.star(ctx,Math.floor(Math.random() * 6 + 3), size / 2, size);
        ctx.fill();
        ctx.stroke();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

}

var bgImg;
var nowx = 0;
var nowy = 0;

async function initDraw() {
    wTexture = Math.floor(w / span) * span;
    hTexture = Math.floor(h / span) * span;
    for (let i = 0; i < Math.floor(h / span); i++) {
        drawRow(span * 0.5, span * (0.5 + i));
    }


    bgImg = await createImageBitmap(ctx.getImageData(0, 0, wTexture, hTexture));
    console.log(bgImg);

ctx.font = "50px serif";
    ctx.drawImage(bgImg, 0, 0);
    // draw()

    nowx = w;
    nowy = h;

}

let anowx;
let anowy;


function draw(f) { // framecount

    anowx = wTexture*xp + nowx;
    anowy = hTexture*yp + nowy;

    ctx.clearRect(0, 0, w, h);

    // ctx.drawImage(bgImg, wTexture - nowx, hTexture - nowy, nowx, nowy, 0, 0, nowx, nowy);
    // ctx.drawImage(bgImg, 0, hTexture - nowy, w - nowx, nowy, nowx, 0, w - nowx, nowy);
    // ctx.drawImage(bgImg, wTexture - nowx, 0, nowx, h - nowy, 0, nowy, nowx, h - nowy);
    // ctx.drawImage(bgImg, 0, 0, w - nowx, h - nowy, nowx, nowy, w - nowx, h - nowy);

    ctx.drawImage(bgImg, wTexture - anowx, hTexture - anowy, anowx, anowy, 0, 0, anowx, anowy);
    ctx.drawImage(bgImg, 0, hTexture - anowy, w - anowx, anowy, anowx, 0, w - anowx, anowy);
    ctx.drawImage(bgImg, wTexture - anowx, 0, anowx, h - anowy, 0, anowy, anowx, h - anowy);
    ctx.drawImage(bgImg, 0, 0, w - anowx, h - anowy, anowx, anowy, w - anowx, h - anowy);
    
    nowx = (nowx + vx) % wTexture;
    nowy = (nowy + vy) % hTexture;


    raf = requestAnimationFrame(draw);
}

export function clearBg(){
    cancelAnimationFrame(raf);
    ctx.clearRect(0, 0, w, h);
    c.remove();
}