describe('Demo Web Shop UI Testid', () => {

    // Määrame baas-URL'i enne iga testi
    beforeEach(() => {
        cy.visit('http://demowebshop.tricentis.com');
    });

    // --- TEST 1: Kontrolli avalehe pealkirja ja logo olemasolu (PASS) ---
    it('peaks kontrollima avalehe pealkirja ja DWS logo nähtavust', () => {
        // Kontrollime lehe pealkirja (tab-i pealkiri)
        cy.title().should('include', 'Demo Web Shop');
        // Kontrollime veebipoe logo nähtavust
        cy.get('.header-logo > a > img').should('be.visible');
        // Kontrollime peamiste navigatsioonilinkide olemasolu
        cy.get('.top-menu > li').should('have.length.at.least', 5);
    });

    // --- TEST 2: Kontrolli kasutaja registreerimislingile navigeerimist (PASS) ---
    it('peaks navigeerima edukalt registreerimislehele', () => {
        // Leia ja kliki 'Register' lingil päises
        cy.get('.ico-register').click();
        // Kontrolli, et URL on muutunud ja sisaldab '/register'
        cy.url().should('include', '/register');
        // Kontrolli, et registreerimisvormi pealkiri on nähtav
        cy.get('.page-title').should('contain', 'Register');
    });

    // --- TEST 3: Toote otsimine ja tulemuste kontroll (PARANDATUD) ---
    it('peaks leidma toote otsingu kaudu (Search)', () => {
        const otsitavToode = 'Computer';

        // Sisesta otsingusõna otsinguväljale
        cy.get('#small-searchterms').type(otsitavToode);
        // Kliki otsingunupul
        cy.get('input[type="submit"][value="Search"]').click();

        // PARANDUS: Kontrollime, et URL sisaldab tegelikku parameetrit 'q=Computer'
        cy.url().should('include', 'q=Computer'); 

        // Kontrolli, et otsingutulemuste leht on nähtav
        cy.get('.page-title').should('contain', 'Search');
        // Kontrolli, et tulemuste hulgast leitakse vähemalt üks toode
        cy.get('.product-item').should('have.length.at.least', 1);
    });

    // --- TEST 4: Toote lisamine ostukorvi (PARANDATUD) ---
    it('peaks edukalt lisama toote ostukorvi', () => {
        const tooteNimi = 'Fiction';

        // Navigeeri raamatute lehele (Book)
        cy.get('.top-menu > li:nth-child(1) > a').click();

        // Leia toode 'Fiction' ja kliki 'Add to cart' nupul
        cy.contains('.product-item', tooteNimi)
          .find('input[type="button"][value="Add to cart"]').click();

        // Kontrolli, et ostukorvi teavitus riba ilmub roheliselt
        cy.get('.bar-notification.success').should('be.visible')
          .and('contain', 'The product has been added to your shopping cart');

        // PARANDUS: Kasuta õiget CSS selektorit ostukorvi kogusele (enne: #shopping-cart-qty)
        cy.get('.cart-qty').should('contain', '(1)');
    });

    // --- TEST 5: Sisselogimine kehtetu kasutajatunnusega (PASS) ---
    it('peaks sisselogimisel näitama veateadet kehtetu e-posti aadressi korral', () => {
        const valeEmail = 'vale@email.ee';
        const parool = 'parool123';

        // Kliki 'Log in' lingil päises
        cy.get('.ico-login').click();
        // Sisesta vale e-posti aadress
        cy.get('#Email').type(valeEmail);
        // Sisesta parool
        cy.get('#Password').type(parool);
        // Kliki sisselogimise nupul
        cy.get('.login-button').click();

        // Kontrolli, et ilmub veateade
        cy.get('.validation-summary-errors').should('be.visible')
          .and('contain', 'No customer account found');
    });


});