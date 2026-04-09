const produkte = [
    { id: 1, name: "Super Bass X-100", preis: 199.99 },
    { id: 2, name: "Smartwatch Pro", preis: 249.00 },
    { id: 3, name: "Retro Cam 500", preis: 389.00 }
];

let warenkorb = [];
const gespeicherterWarenkorb = localStorage.getItem('meinWarenkorb');

if (gespeicherterWarenkorb) {
    warenkorb = JSON.parse(gespeicherterWarenkorb);
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('cart-badge').innerText = warenkorb.length;
});

function produktHinzufuegen(gesuchteId, bestellMenge = 1) {
    let gefundenesProdukt = produkte.find(produkt => produkt.id === gesuchteId);
    let anzahl = parseInt(bestellMenge);

    for (let i = 0; i < anzahl; i++) {
        warenkorb.push(gefundenesProdukt);
    }
    
    document.getElementById('cart-badge').innerText = warenkorb.length;
    console.log("Aktueller Warenkorb:", warenkorb);

    localStorage.setItem('meinWarenkorb', JSON.stringify(warenkorb));
}

document.addEventListener("DOMContentLoaded", function() {
    const mainPhoto = document.querySelector('.main-photo');
    const thumbnails = document.querySelectorAll('.image-gallery img');

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            mainPhoto.src = this.src;
            thumbnails.forEach(t => t.style.border = 'none');
            this.style.border = '2px solid var(--primary-color)';
        });
    });
});