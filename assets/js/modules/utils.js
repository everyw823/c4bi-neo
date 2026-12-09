export function generateUID(length, fill) {
    return (fill.repeat(length) + (Math.floor(Math.random() * Math.pow(36, length))).toString(36)).slice(length * -1);
}

export function mulberry32(a) {
    return function () {
        var t = a += 0x6D2B79F5;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
}

const encoder = new TextEncoder();


export function fnv1a32(input) { // used to seedify string
    const bytes = typeof input === "string" ? encoder.encode(input) : input;
    let hash = 0x811c9dc5;                    // 32-bit offset basis
    for (let i = 0; i < bytes.length; i++) {
        hash ^= bytes[i];
        hash = Math.imul(hash, 0x01000193);     // FNV prime, 32-bit multiply
    }
    return hash >>> 0;                        // unsigned 32-bit result
}

// const toHex32 = (n) => n.toString(16).padStart(8, "0");

// for (const s of ["", "a", "foobar", "Hello, World!"]) {
//   console.log(JSON.stringify(s).padEnd(16), toHex32(fnv1a32(s)));
// }

export function getCSSVars() {
    css = getComputedStyle(document.documentElement);
    return {
        0: css.getPropertyValue("--decoration-0"),
        1: css.getPropertyValue("--decoration-1"),
        2: css.getPropertyValue("--decoration-2"),
        3: css.getPropertyValue("--decoration-3")
    }
}

export function getUUID() {

    return localStorage.getItem("uuid");

}

export function isNeizhi() {
    var ua = navigator.userAgent.toLowerCase();
    console.log(ua);
    if (ua.match(/MicroMessenger/i) == "micromessenger") {
        return "weixin";
    } else if (ua.match(/QQ/i) == "qq") {
        return "QQ";
    } else if (ua.match(/Alipay/i) == "alipay" && payway == 2) {
        return "alipay";
    }
    return false;
} // 'neizhi' means 'Built-in', chinese internal browsers are bad so i want to redirect my chinese audience into standalone browsers

let translations = null;

function i18nTU(key, fallback = '') {
    if (translations === null) {
        const el = document.getElementById('i18n-data');
        try {
            translations = el ? JSON.parse(el.textContent) : {};
        } catch (e) {
            console.warn('i18n: could not parse #i18n-data', e);
            translations = {};
        }
    }
    return (translations[key] != null) ? translations[key] : fallback;
}

export function parseTimespan(startTime, endTime) {
    const timeDiff = endTime - startTime;
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
    const units = {
        d: i18nTU('time_unit_day', 'd '),
        h: i18nTU('time_unit_hour', 'h '),
        m: i18nTU('time_unit_minute', 'm '),
        s: i18nTU('time_unit_second', 's'),
    }


    let timeString = '';
    // if (days > 0) timeString += `${days}${units.d}`;
    // if (hours > 0) timeString += `${hours}${units.h}`;
    // if (minutes > 0) timeString += `${minutes}${units.m}`;
    // if (seconds > 0) timeString += `${seconds}${units.s}`;

    if (days > 0) timeString += `<span class="digital dd --days">${days}</span>${units.d}`;
    if (hours > 0) timeString += `<span class="digital dd --hours">${hours}</span>${units.h}`;
    if (minutes > 0) timeString += `<span class="digital dd --mins">${minutes}</span>${units.m}`;
    if (seconds > 0) timeString += `<span class="digital dd --secs">${seconds}</span>${units.s}`;
    return timeString;
}

export function handleTimespan() {
    const timeContext = document.querySelector(".content");
    if (!timeContext) { return }
    const rootTimeElem = timeContext.querySelector("#rootTime")
    const rootTime = rootTimeElem.getAttribute("datetime");
    
    const intervals = timeContext.querySelectorAll(".time-interval");
    if (intervals) {
        intervals.forEach(element => {
            const startTime = new Date(rootTime)
            const endTime = new Date(element.getAttribute("datetime"))
            const timeString = parseTimespan(startTime, endTime)
            element.innerHTML = "+" + timeString;

        });
    }
}