import { generateUID } from "./utils";

export function tintSVG(svgElement, strokeColor, fillColor) {


    svgElement.querySelectorAll('[stroke]').forEach(el => {
        if (el.getAttribute('stroke') !== 'none') {
            el.setAttribute('stroke', strokeColor);
        }
    });

    svgElement.querySelectorAll('[fill]').forEach(el => {
        if (el.getAttribute('fill') !== 'none') {
            el.setAttribute('fill', fillColor);
        }
    });

    const svgStyle = svgElement.querySelector('style');
    if (svgStyle) {
        svgStyle.textContent = svgStyle.textContent
            .replace(/stroke:\s*#[0-9a-fA-F]{3,6}/g, `stroke: ${strokeColor}`)
            .replace(/fill:\s*#[0-9a-fA-F]{3,6}/g, `fill: ${fillColor}`);
    }
}