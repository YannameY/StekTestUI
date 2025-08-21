
import { CONFIG, CREDENTIALS, TEST_DATA} from '../fixtures/config';
import {
    LOGIN_SELECTORS,
    NAVIGATION_SELECTORS,
    DISTRICT_SELECTORS,
    TABLE_SELECTORS,
    LOGOUT_SELECTORS
} from '../fixtures/selectors';


Cypress.Commands.add('login', (username = CREDENTIALS.USERNAME, password = CREDENTIALS.PASSWORD) => {
    cy.visit(CONFIG.BASE_URL);

    cy.get(LOGIN_SELECTORS.LOGIN_INPUT)
        .clear()
        .type(username);

    cy.get(LOGIN_SELECTORS.PASSWORD_FIELD)
        .click();

    cy.get(LOGIN_SELECTORS.PASSWORD_INPUT)
        .clear()
        .type(password);

    cy.get(LOGIN_SELECTORS.SUBMIT_BUTTON)
        .click();

    // Обработка модального окна (если появляется)
    cy.wait(1000);
    cy.get('body').then(($body) => {
        const $button = $body.find(LOGIN_SELECTORS.YES_BUTTON);

        if ($button.length && $button.is(':visible')) {

            cy.wrap($button).click({ force: true });
            cy.log('Модальное окно обработано');
        } else {
            cy.log('Модальное окно не появилось, продолжаем тест');
        }
    });

});


Cypress.Commands.add('logout', () => {
    cy.get(LOGOUT_SELECTORS.PROFILE, { timeout: 10000 })
        .click();

    cy.get(LOGOUT_SELECTORS.EXIT, { timeout: 10000 })
        .click();

});


Cypress.Commands.add('navigateToAccounts', () => {
    cy.get(NAVIGATION_SELECTORS.ACCOUNTS_MENU, { timeout: 10000 })
        .click();
});




Cypress.Commands.add('clickFirstCard', () => {
    cy.get(NAVIGATION_SELECTORS.FIRST_CARD, { timeout: 10000 })
        .click();

});

Cypress.Commands.add('addDistrict', (districtName = TEST_DATA.DISTRICT_NAME) => {
    cy.get(DISTRICT_SELECTORS.ADD_BUTTON, { timeout: 10000 })
        .click();

    cy.contains(DISTRICT_SELECTORS.DISTRICT_OPTION, { timeout: 10000 })
        .click();

    cy.get(DISTRICT_SELECTORS.DISTRICT_INPUT, { timeout: 10000 })
        .clear()
        .type(districtName);

    cy.get(DISTRICT_SELECTORS.SAVE_BUTTON, { timeout: 10000 })
        .click();
});


Cypress.Commands.add('editDistrict', (districtName = TEST_DATA.DISTRICT_EDIT_NAME) => {
    cy.contains(TABLE_SELECTORS.ROW, TEST_DATA.DISTRICT_NAME)
        .find(TABLE_SELECTORS.EDIT_BUTTON)
        .click();

    cy.get(DISTRICT_SELECTORS.DISTRICT_INPUT, { timeout: 5000 })
        .clear()
        .type(districtName)
        .blur();

    cy.get(DISTRICT_SELECTORS.SAVE_BUTTON, { timeout: 10000 })
        .click();
    cy.wait(5000);

});



Cypress.Commands.add('deleteDistrict', () => {
    const districtNames = [TEST_DATA.DISTRICT_EDIT_NAME, TEST_DATA.DISTRICT_NAME];

    if(districtNames) {
        cy.contains(TABLE_SELECTORS.ROW, TEST_DATA.DISTRICT_EDIT_NAME)
            .find(TABLE_SELECTORS.CHECKBOX)
            .click({force: true});
    } else {
        cy.contains(TABLE_SELECTORS.ROW, TEST_DATA.DISTRICT_NAME)
            .find(TABLE_SELECTORS.CHECKBOX)
            .click({force: true});
    }
    cy.get(TABLE_SELECTORS.DELETE_BUTTON)
        .click();

    cy.contains(TABLE_SELECTORS.POPUP, ' Да ')
        .should('be.visible')
        .click();

});

Cypress.Commands.add('verifyDistrictsNotExist', (districtNames = [TEST_DATA.DISTRICT_EDIT_NAME, TEST_DATA.DISTRICT_NAME]) => {
    cy.wait(1000);
    districtNames.forEach(name => {
        cy.get('body').should('not.contain', name);
    });
});


Cypress.Commands.add('verifyTitle', (expectedTitle) => {
    cy.get(NAVIGATION_SELECTORS.FIRST_CARD, { timeout: 10000 })
        .click();

    cy.get(DISTRICT_SELECTORS.ADD_BUTTON, { timeout: 10000 })
        .click();

    cy.contains(DISTRICT_SELECTORS.DISTRICT_OPTION, { timeout: 10000 })
        .click();

    cy.get('.v-toolbar__title.noselect.pl-1.text-subtitle-1.pr-1')
        .should('be.visible')
        .and('contain.text', expectedTitle);
});


Cypress.Commands.add('verification', (districtName) => {
    cy.contains(districtName, { timeout: 10000 })
        .should('be.visible');
});