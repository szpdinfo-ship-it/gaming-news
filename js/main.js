// Megkeressük a megosztás gombot az oldalon
const shareBtn = document.querySelector('.share-btn');

// Ellenőrizzük, hogy létezik-e a gomb (hogy a főoldalon ne dobjon hibát, ahol nincs ilyen gomb)
if (shareBtn) {
    shareBtn.addEventListener('click', () => {
        // Lemásoljuk a jelenlegi weboldal URL-jét (linkjét)
        const currentUrl = window.location.href;
        
        // Használjuk a böngésző beépített vágólap API-ját
        navigator.clipboard.writeText(currentUrl).then(() => {
            
            // Ha sikeres volt a másolás, adunk egy kis vizuális visszajelzést
            const originalText = shareBtn.textContent;
            shareBtn.textContent = 'Link másolva! 📋';
            shareBtn.style.backgroundColor = '#2ecc71'; // Zöldre váltjuk a gombot
            
            // 3 másodperc múlva visszaállítjuk az eredeti állapotot a setTimeout segítségével
            setTimeout(() => {
                shareBtn.textContent = originalText;
                shareBtn.style.backgroundColor = ''; // A CSS-ben megadott szín tér vissza
            }, 3000);
            
        }).catch(err => {
            console.error('Hiba történt a másoláskor: ', err);
        });
    });
}

// --- KOMMENT SZEKCIÓ LOGIKA ---
const commentForm = document.getElementById('comment-form');
const commentInput = document.getElementById('comment-input');
const commentsList = document.getElementById('comments-list');
const commentCountDisplay = document.getElementById('comment-count');

let commentCount = 0; // Ezzel számoljuk, hány komment van

if (commentForm) {
    // Figyeljük, ha valaki elküldi az űrlapot
    commentForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Ez nagyon fontos! Megakadályozza, hogy az oldal újratöltsön küldéskor.

        const commentText = commentInput.value.trim(); // Eltávolítjuk a felesleges szóközöket az elejéről/végéről

        if (commentText !== '') {
            // Létrehozunk egy új 'div' elemet a memóriában
            const newComment = document.createElement('div');
            newComment.classList.add('comment'); // Ráadjuk a CSS osztályt

            // Aktuális dátum és idő lekérése
            const now = new Date();
            const timeString = now.toLocaleDateString('hu-HU') + ' ' + now.toLocaleTimeString('hu-HU', {hour: '2-digit', minute:'2-digit'});

            // Beletesszük a tartalmat az új HTML elemünkbe
            newComment.innerHTML = `
                <div class="comment-header">Vendég • ${timeString}</div>
                <div class="comment-body">${commentText}</div>
            `;

            // Belerakjuk a listába (a prepend() miatt a legújab kerül legfelülre)
            commentsList.prepend(newComment);

            // Növeljük a számlálót, és frissítjük a kijelzőt
            commentCount++;
            commentCountDisplay.textContent = commentCount;

            // Kiürítjük a beviteli mezőt a következő kommenthez
            commentInput.value = '';
        }
    });
}


// --- JÁTÉKTESZTEK ABC SZERINTI RENDEZÉSE ---
const sortSelect = document.getElementById('sort-select');
const reviewsContainer = document.getElementById('reviews-container');

if (sortSelect && reviewsContainer) {
    sortSelect.addEventListener('change', (e) => {
        const sortOrder = e.target.value; // Megnézzük, mit választott a user ('asc' vagy 'desc')
        
        if (!sortOrder) return; // Ha visszavált a "Válassz..." opcióra, nem csinálunk semmit

        // Összegyűjtjük a kártyákat egy tömbbe, hogy a JS tudja őket rendezni
        const cardsArray = Array.from(reviewsContainer.querySelectorAll('.review-card'));

        // A tömb beépített sort() függvényével sorba állítjuk őket
        cardsArray.sort((a, b) => {
            // Kiolvassuk a data-title értékét, és csupa kisbetűssé alakítjuk az összehasonlításhoz
            const titleA = a.getAttribute('data-title').toLowerCase();
            const titleB = b.getAttribute('data-title').toLowerCase();

            if (sortOrder === 'asc') {
                // localeCompare: gondoskodik róla, hogy a magyar ékezetes betűk is jó helyre kerüljenek
                return titleA.localeCompare(titleB, 'hu'); 
            } else {
                return titleB.localeCompare(titleA, 'hu');
            }
        });

        // A varázslat: visszapakoljuk a rendezett kártyákat a konténerbe.
        // Mivel az appendChild meglévő elemeknél mozgatást jelent, a kártyák fizikailag is helyet cserélnek a képernyőn!
        cardsArray.forEach(card => {
            reviewsContainer.appendChild(card);
        });
    });
}