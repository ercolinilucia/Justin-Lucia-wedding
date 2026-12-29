
const busta = document.getElementById("busta");
const copertina = document.getElementById("copertina");
const invito = document.getElementById("invito");

// APERTURA DELLA BUSTA

busta.addEventListener("click", function () {

    busta.disabled = true;
    busta.classList.add("aperta");

    setTimeout(function () {

        copertina.style.transition = "opacity 0.8s";
        copertina.style.opacity = "0";

        setTimeout(function () {

            copertina.hidden = true;
            invito.hidden = false;

            window.scrollTo(0, 0);

            avviaAnimazioni();

        }, 800);

    }, 1700);

});

// CONTO ALLA ROVESCIA

const matrimonio = new Date(
    "2027-10-15T10:30:00+02:00"
).getTime();

function aggiornaCountdown() {

    const adesso = new Date().getTime();
    const distanza = Math.max(0, matrimonio - adesso);

    const giorni = Math.floor(
        distanza / (1000 * 60 * 60 * 24)
    );

    const ore = Math.floor(
        distanza / (1000 * 60 * 60) % 24
    );

    const minuti = Math.floor(
        distanza / (1000 * 60) % 60
    );

    const secondi = Math.floor(
        distanza / 1000 % 60
    );

    document.getElementById("countdown").innerHTML = `
        <div>
            <strong>${giorni}</strong>
            <small>GIORNI</small>
        </div>

        <div>
            <strong>${ore}</strong>
            <small>ORE</small>
        </div>

        <div>
            <strong>${minuti}</strong>
            <small>MINUTI</small>
        </div>

        <div>
            <strong>${secondi}</strong>
            <small>SECONDI</small>
        </div>
    `;
}

aggiornaCountdown();

setInterval(aggiornaCountdown, 1000);

// ANIMAZIONI DURANTE LO SCORRIMENTO

function avviaAnimazioni() {

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const elementi = document.querySelectorAll(
        ".hero > *, .racconto, .foto-location, " +
        ".due-foto, .foto-romantica, .intermezzo > *, " +
        "section h2, footer > *"
    );

    const osservatore = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visibile");

                    osservatore.unobserve(entry.target);

                }

            });

        },

        { threshold: 0.08 }

    );

    elementi.forEach(function (elemento) {

        elemento.classList.add("animazione");

        osservatore.observe(elemento);

    });

}
