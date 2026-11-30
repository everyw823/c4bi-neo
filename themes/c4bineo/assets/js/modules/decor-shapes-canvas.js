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

export function createBitmap() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    const svginner = SHAPE_BUILDERS['x']();
    svg.setAttribute('viewBox', `0 0 16 16`);
    svg.setAttribute('width', `${w}`);
    svg.setAttribute('height', `${h}`);
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.style.cssText = [
        `position:absolute;`,
        `transform: translate(-50%,-50%)`,
        `pointer-events: none`,
        'overflow: visible',
        `z-index:-1`
    ].join(";");

    svg.appendChild(svginner[0]);
    console.log(typeof svg)
    console.log(createImageBitmap(svg));
}
