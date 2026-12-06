




async function reloadGuestbook() {
    const gbOverlay = document.getElementById("gbOverlay");
    const entryTemplate = document.getElementById("gbEntry");
    const d = document.getElementById('gbDisplay');

    if (!(gbOverlay && entryTemplate && d)) {
        return false;
    }

    if (gbOverlay && entryTemplate && d) {
        var res = await fetch('https://guestbook.c4bi.net/api/v1/entries/', { // 如果你看到这里了别骂我，我会改的！
            method: 'GET'
        }).then(response => {
            if (!response.ok) {
                return Promise.reject(response);
            } else {
                return response.json();
            }
        })
        d.innerText = "";
        let i = 0;
        for (elem of res) {
            const elemNow = elem;
            const entry = document.importNode(entryTemplate.content, true);
            const title = entry.querySelector(".guestbook__display__entry__title");
            const sec = entry.querySelector("section");
            const time = entry.querySelector(".guestbook__display__entry__time");
            title.textContent = "来自" + (elemNow.name === "" ? "・3・" : elemNow.name);
            const content = entry.querySelector(".guestbook__display__entry__content")
            content.textContent = elemNow.comment;
            time.setAttribute("datetime", elemNow.created);
            const datetime = new Date(elemNow.created + "+00:00");

            const formatted = new Intl.DateTimeFormat(undefined, {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            }).format(datetime);

            time.textContent = formatted;

            d.appendChild(entry);

            i++;
            if (i == 20) { break }
        }
        if (i === 0) {
            gbOverlay.style.display = "flex";
        }
    } else {
        return false;
    }
}


export async function initGuestBook() {

    const d = document.getElementById('gbDisplay');
    if (!d) { return false; }

    await reloadGuestbook();


    const gbContent = document.getElementById("gbContent");
    const gbTextcount = document.getElementById("gbTextcount");

    gbContent.addEventListener("input", e => {
        gbTextcount.textContent = gbContent.value.length;
    })

    document.getElementById('guestbook').addEventListener('submit', function (event) {

        event.preventDefault();
        const inputs = this.querySelectorAll(".gi");
        const formData = new FormData(this);
        const object = {};
        formData.forEach((value, key) => object[key] = value);
        const json = JSON.stringify(object);
        inputs.forEach((e) => { e.value = " " });
        fetch('https://guestbook.c4bi.net/api/v1/entries/', {
            method: 'POST',
            headers: {
                'accept': 'application/json',
                "content-type": "application/json",
            },
            body: json,
        }).then(response => {
            if (!response.ok) {
                return Promise.reject(response);
            }
        })
            .then(data => {
                reloadGuestbook().then();


            }).catch(error => {
                if (typeof error.json === "function") {
                    error.json().then(jsonError => {
                        console.log("Json error from API");
                        console.log(jsonError);
                    }).catch(genericError => {
                        console.log("Generic error from API");
                        console.log(error.statusText);
                    });
                } else {
                    console.log("Fetch error");
                    console.log(error);
                }
            });

    });
    return true;
}