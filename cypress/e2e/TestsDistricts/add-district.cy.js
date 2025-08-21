import {DISTRICT_SELECTORS} from "../../fixtures/selectors";

describe("Добавление уровня «Район»", () => {
    const testDistrictName = `Test Энерго`;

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
        cy.addDistrict(testDistrictName);
        cy.verifyDistrictAdded(testDistrictName);

    });

    it("3. Редактирование узла", () => {
        const testDistrictName = `Test Тепло`;

        cy.navigateToAccounts();
        cy.clickFirstCard();
        cy.editDistrict();
        cy.verifyDistrictAdded(testDistrictName);


    });

     it("4. Удаление узла", () => {
        cy.navigateToAccounts();
        cy.clickFirstCard();
        cy.deleteDistrict();
        cy.verifyDistrictsNotExist(['Test Тепло', 'Test Энерго']);

    });

    it("5. Выход из системы", () => {
        cy.logout();
        cy.verifyTitleEXit('Вход');
    });

});


