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