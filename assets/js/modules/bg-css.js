const ratio = window.devicePixelRatio;
import { fnv1a32,mulberry32,getUUID } from "./utils";
import { S } from "./shapes";

function drawRow(c, x, y, diff) {
    const seed = fnv1a32(getUUID() + diff);
    const rand = mulberry32(seed);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#ffffff08"
    ctx.strokeStyle = "#fff2"

    const maxSize = 12 ;
    const span = 60;
    for (let i = 0; i < Math.ceil((c.width - x) / span); i++) {


        ctx.translate(i * span + x - maxSize / 2, y - maxSize / 2);
        ctx.rotate((rand() - 0.5) * Math.PI / 2);
        ctx.beginPath()
        const size = Math.floor(rand() * maxSize) + maxSize / 4;
        const s = Math.floor(rand() * 3);
        switch (s) {
            case (0):
                S.dot(ctx, size / 2);
                break;
            case (1):
                S.square(ctx, size);
                break;
            case (2):
                S.star(ctx, Math.floor(rand() * 5 + 4), size / 2, size);
                break;
            default:
                console.log("-3-");

        }
        ctx.fill();
        ctx.stroke();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

}



export function initDraw(el) {

    const c = document.createElement("canvas");

   const ctx = c.getContext("2d");
   c.width = el.clientWidth;
   c.height = el.clientHeight;
   ctx.clearRect(0, 0, c.width, c.height);
   c.style.width = `${c.width }px`;
   c.style.height = `${c.height }px`;

    const span = 60;
   wTexture = Math.floor(c.width / span) * span;
   hTexture = Math.floor(c.height / span) * span;
    for (let i = 0; i < Math.floor(c.height / span); i++) {
        drawRow(c, span * 0.5, span * (0.5 + i), i);
    }
   return c;

}