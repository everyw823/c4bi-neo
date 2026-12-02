import { mulberry32, fnv1a32, generateUID } from "./utils";

const SVG_NS = "http://www.w3.org/2000/svg"
const containerwh = 20;
const w = 5;
const h = 5;

function svgEl(name, attrs) {
    const node = document.createElementNS(SVG_NS, name);
    for (const key in attrs) { node.setAttribute(key, attrs[key]); }
    return node;
}

const SHAPE_BUILDERS = {
    dot: () => [svgEl('circle', { cx: 12, cy: 12, r: 9.5, fill: 'currentColor' })],
    ring: () => [svgEl('circle', {
        cx: 12, cy: 12, r: 8.5, fill: 'none',
        stroke: 'currentColor', 'stroke-width': 3.4,
    })],
    square: () => [svgEl('rect', { x: 4, y: 4, width: 16, height: 16, fill: 'currentColor' })],
    diamond: () => [svgEl('polygon', { points: '12,1 23,12 12,23 1,12', fill: 'currentColor' })],
    triangle: () => [svgEl('polygon', {
        points: '12,2.5 22,21.5 2,21.5', fill: 'currentColor',
        'stroke-linejoin': 'round',
    })],
    cross: () => [svgEl('path', {
        d: 'M12 3v18M3 12h18', fill: 'none', stroke: 'currentColor',
        'stroke-width': 3.2, 'stroke-linecap': 'round',
    })],
    x: () => [svgEl('path', {
        d: 'M5 5l14 14M19 5L5 19', fill: 'none', stroke: 'currentColor',
        'stroke-width': 3.2, 'stroke-linecap': 'round',
    })],
};

const SHAPES = ['dot','ring']



function getPoints(el, rand){
    
    const width = el.clientWidth;
    const height = el.clientHeight;
    let wblocks = Math.round(width / containerwh);
    let hblocks = Math.max(Math.floor(height / containerwh),1);
    console.log((height / containerwh) % 1 + rand());
    let points = [];
    for(i=0;i<wblocks;i++){
        for(j=0;j<hblocks;j++){
            const pt = {
                x : i * containerwh + rand()*containerwh - containerwh/2,
                y : j * containerwh + ((height / containerwh) % 1 + rand())*containerwh - containerwh/2
            }
            points.push(pt);
        }
    }
    return(points);
}


export function drawPoints(elem){
    // generateUID(8, 'a')
    const seed = elem.dataset.seed? fnv1a32(elem.dataset.seed) : fnv1a32(elem.innerText);
    const rand = mulberry32(seed);

   getPoints(elem,rand).forEach((p) => {
        const svg = document.createElementNS(SVG_NS, 'svg');
        const svginner = SHAPE_BUILDERS[SHAPES[Math.floor((rand()*SHAPES.length))]]();
        svg.setAttribute('viewBox', `0 0 16 16`);
        svg.setAttribute('width', `${w}`);
        svg.setAttribute('height', `${h}`);
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        svg.style.cssText = [
            `position:absolute;`,
            `transform: translate(-50%,-50%)  scale(${0.9+rand()*0.2})` ,
            `top:${p.y}px`,
            `left:${p.x}px`,
            `pointer-events: none`,
            `opacity:${rand()*0.5}`,
            'overflow: visible',
            `z-index:-1`
        ].join(";");
        
        svg.appendChild(svginner[0]);
        elem.appendChild(svg);
    })
}

