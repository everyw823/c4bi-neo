import { generateUID } from "./modules/utils";
import { tintSVG } from "./modules/svg";


document.addEventListener('DOMContentLoaded', () => {


    SVGInject(document.querySelectorAll('.injectable')).then(() => {
        const svgs = document.querySelectorAll('svg');
        svgs.forEach((el) => {
            const svgStyle = el.querySelector('style');
            const c = [];
            svgStyle.textContent.matchAll(/\.([^0-9]\S*)\s*[\,,{]/g).forEach(e => {
                c.push(e[1]);
            });
            const uuid = "c" + generateUID(6, 'a');
            const classes = c.filter((item, index) => c.indexOf(item) === index); // 去重

            classes.forEach(cls => {
                el.innerHTML = el.innerHTML.replaceAll(cls, () => `${uuid}-${cls}`);
            });
        })
        tintSVG(svgs, "#fff", "transparent");
    });


});
