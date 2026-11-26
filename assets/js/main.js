import { generateUID } from "./modules/utils";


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
    });

    const escapeIndicator = document.getElementById("escapeScrollListener");
    let debounced = false;

    function handleSecretShuffle() {
        if (!debounced) {
            const rect = escapeIndicator.getBoundingClientRect()

            if (rect.top < 0) {
                escapeIndicator.innerHTML = "我摸摸狗";
                window.removeEventListener('scroll', handleSecretShuffle);
            }

            debounced = true;
            setTimeout(() => {
                if (debounced) {
                    debounced = false;
                }
            }, 100)
        }
    }
    window.addEventListener('scroll', handleSecretShuffle)



});
