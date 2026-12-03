export function handleTimeSpan() {
    const timeContext = document.querySelector(".content:has(.time-interval)");
    if(!timeContext){return}
    const rootTimeElem = timeContext.querySelector("#rootTime")
    const rootTime = rootTimeElem.getAttribute("datetime");
    const units = {
        d:"天",
        h:"小时",
        m:"分",
        s:"秒"
    }

    const intervals = timeContext.querySelectorAll(".time-interval");
    if(intervals){
    intervals.forEach(element => {
        const startTime = new Date(rootTime)
        const endTime = new Date(element.getAttribute("datetime"))
        console.log(startTime, endTime);
        const timeDiff = endTime - startTime;
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

        let timeString = '';
        // if (days > 0) timeString += `${days}${units.d}`;
        // if (hours > 0) timeString += `${hours}${units.h}`;
        // if (minutes > 0) timeString += `${minutes}${units.m}`;
        // if (seconds > 0) timeString += `${seconds}${units.s}`;

        if (days > 0) timeString += `<span class="digital dd">${days}</span>${units.d}`;
        if (hours > 0) timeString += `<span class="digital dd">${hours}</span>${units.h}`;
        if (minutes > 0) timeString += `<span class="digital dd">${minutes}</span>${units.m}`;
        if (seconds > 0) timeString += `<span class="digital dd">${seconds}</span>${units.s}`;
        
        
        element.innerHTML = timeString + "后";

    });}
}