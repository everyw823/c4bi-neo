import { mulberry32, fnv1a32, generateUID } from "./utils";
var s = []; //shapes
var c; //canvas context
var w;
var h;

const SCENE = {
    
}

const shapes = {
    dot: (r) => {
        c.beginPath();
        c.arc(0, 0, r, 0, 2 * Math.PI, false);
        c.fill();
    },

    square: (w) =>{
        c.strokeRect(-w/2,-w/2,w,w);
    }
}

export function animationInit(ctx, width, height) {
    c = ctx;
    w = width;
    h = height;
    for (let i = 0; i < 5; i++) {
        const shape = {
            id: i,
            x: w * Math.random(),
            y: h * Math.random(),
            vx: 0,
            vy: 0
        }
        s.push(shape)
    }

    ctx.fillStyle = "white";

    requestAnimationFrame(draw);
    console.log(s);

}

function giveMomentum(vx,vy){
    v = dx - dy
    
}

function draw(f) { // framecount
    c.clearRect(0, 0, w, h);
    
    for (const el of s) {
        
        c.translate(el.x,el.y);
        c.rotate(el.r);
        
        shapes['square'](32);
c.setTransform(1, 0, 0, 1, 0, 0);
    }
    requestAnimationFrame(draw);
}