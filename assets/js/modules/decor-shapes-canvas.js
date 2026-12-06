import { mulberry32, fnv1a32, getUUID } from "./utils";
import { S } from "./shapes";
var ctx; //canvas context
var containerwh;
const ratio = window.devicePixelRatio;

function getPoints(w, h, rand) {

    const width = w;
    const height = h;
    let wblocks = Math.round(width / containerwh);
    let hblocks = Math.max(Math.floor(height / containerwh), 1);
    let points = [];
    for (i = 0; i < wblocks; i++) {
        for (j = 0; j < hblocks; j++) {
            const pt = {
                x: i * containerwh + rand() * containerwh - containerwh / 2,
                y: j * containerwh + ((height / containerwh) % 1 + rand()) * containerwh - containerwh / 2
            }
            points.push(pt);
        }
    }
    return (points);
}

export function initScatter(canvas, span, shape) {

     const seed = fnv1a32(getUUID());
    const rand = mulberry32(seed);

    ctx = canvas.getContext("2d");
    
    
    containerwh = span * ratio;
    
    getPoints(canvas.width, canvas.height, rand).forEach(el => draw(el, shape,rand));

}


function draw(el, shape,rand) {
    const opacity = Math.floor(rand() * 64).toString(16).padStart(2, '0');


    ctx.translate(el.x, el.y);
    ctx.rotate((rand() - 0.5) * Math.PI / 6);

    ctx.beginPath();

    const fos = Math.floor(rand() * 2);
    const size = Math.floor(rand() * 8 + 2) * ratio;

    const s = Math.floor(rand() * 3);
    ctx.fillStyle = `#ffffff${opacity}`;
    ctx.strokeStyle = `#ffffff${opacity}`;
    if (shape) {
        shape(ctx);
    } else {
        switch (s) {
            case (0):
                S.dot(ctx,size/2);
                break;
            case (1):
                S.square(ctx,size);
                break;
            case (2):
                S.star(ctx,Math.floor(rand() * 12 + 3), size / 2, size);
                break;
            default:
                console.log("-3-");

        }
    }
    if (fos) {

        ctx.fill();
    }
    else {

        ctx.stroke()
    }



    ctx.setTransform(1, 0, 0, 1, 0, 0);
}



// ctx.setTransform(1, 0, 0, 1, 0, 0);
