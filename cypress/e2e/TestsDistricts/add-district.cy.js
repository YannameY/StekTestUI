import {DISTRICT_SELECTORS} from "../../fixtures/selectors";
import {TEST_DATA} from "../../fixtures/config";

describe("Добавление уровня «Район»", () => {

    beforeEach(() => {
        cy.login();
    });

    it("1. проверка диалогового окна", () => {
        cy.navigateToAccounts();
        cy.verifyTitle('Район (создание)');
    });


    it("2. добавление уровня «Район» в таблицу", () => {

        cy.navigateToAccounts();
        cy.clickFirstCard();
        cy.addDistrict();
        cy.verification(TEST_DATA.DISTRICT_NAME);

    });

    it("3. Редактирование узла", () => {

        cy.navigateToAccounts();
        cy.clickFirstCard();
        cy.editDistrict();
        cy.verification(TEST_DATA.DISTRICT_EDIT_NAME);


    });

     it("4. Удаление узла", () => {
        cy.navigateToAccounts();
        cy.clickFirstCard();
        cy.deleteDistrict();
        cy.verifyDistrictsNotExist();

    });

    it("5. Выход из системы", () => {
        cy.logout();
        cy.verification('Вход');
    });

});


