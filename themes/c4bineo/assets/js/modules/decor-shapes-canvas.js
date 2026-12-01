import { mulberry32, fnv1a32, generateUID } from "./utils";
var ctx; //canvas context
var containerwh;

const shapes = {
    dot: (r) => {
        ctx.arc(0, 0, r, 0, 2 * Math.PI, false);
    },

    square: (w) => {
        ctx.rect(-w / 2, -w / 2, w, w);
    },

    star: (points, r1, r2) => {
        var p = points;
        var angle = 360 / p;

        var R = r1;
        var r = r2;

        for (var i = 0; i < p; i++) {

            ctx.lineTo(Math.cos((18 + i * angle) / 180 * Math.PI) * R, -Math.sin((18 + i * angle) / 180 * Math.PI) * R);
            ctx.lineTo(Math.cos((54 + i * angle) / 180 * Math.PI) * r, -Math.sin((54 + i * angle) / 180 * Math.PI) * r);
        }
        ctx.closePath();


    }

}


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

export function initScatter(context, width, height, span, shape) {

    ctx = context;
    containerwh = span;

    getPoints(width, height, Math.random).forEach(el => draw(el, shape));
}


function draw(el, shape) {
    const opacity = Math.floor(Math.random() * 128).toString(16).padStart(2, '0');


    ctx.translate(el.x, el.y);
    ctx.rotate((Math.random() - 0.5) * Math.PI / 6);

    ctx.beginPath();

    const fos = Math.floor(Math.random() * 2);
    const size = Math.floor(Math.random() * 8 + 2);

    const s = Math.floor(Math.random() * 3);
    ctx.fillStyle = `#ffffff${opacity}`;
    ctx.strokeStyle = `#ffffff${opacity}`;
    if (shape) {
        shape(ctx);
    } else {
        switch (s) {
            case (0):
                shapes['dot'](size);
                break;
            case (1):
                shapes['square'](size);
                break;
            case (2):
                shapes['star'](Math.floor(Math.random() * 12 + 3), size / 2, size);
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