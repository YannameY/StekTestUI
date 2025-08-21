export const LOGIN_SELECTORS = {
    LOGIN_INPUT: '[data-cy="login"]',
    PASSWORD_INPUT: '[data-cy="password"]',
    PASSWORD_FIELD: ':nth-child(3) > .v-input > .v-input__control > .v-input__slot > .v-text-field__slot',
    SUBMIT_BUTTON: '[data-cy="submit-btn"] > .v-btn__content',
    YES_BUTTON: '[data-cy="btn-yes"]'
};

export const LOGOUT_SELECTORS = {
    PROFILE: ':nth-child(2) > .v-icon__svg',
    EXIT: '[title="Выход"] > .v-btn__content > .notranslate > .v-icon__svg > path'
};

export const NAVIGATION_SELECTORS = {
    ACCOUNTS_MENU: '[href="/fl/accounts/acc_menu"] > .v-list-item__content',
    FIRST_CARD: ':nth-child(1) > .text-center.row > :nth-child(1) > [data-cy="stack-card-button"] > .container > .align-center'
};

export const DISTRICT_SELECTORS = {
    ADD_BUTTON: '[data-cy="btn-add"] > .v-btn__content > .notranslate > .v-icon__svg',
    DISTRICT_OPTION: 'Район',
    DISTRICT_INPUT: ':nth-child(1) > .col > .v-input > .v-input__control > .v-input__slot > .v-text-field__slot > [data-cy="stack-input"]',
    SAVE_BUTTON: '[data-cy="btn-save"] > .v-btn__content'
};

export const TABLE_SELECTORS = {
    CHECKBOX: 'input[data-cy="checkbox"]',
    EDIT_BUTTON: 'button[data-cy="btn-edit"]',
    DELETE_BUTTON: '[data-cy="btn-delete"] > .v-btn__content > .notranslate > .v-icon__svg',
    ROW: 'tr',
    POPUP: '[data-cy="btn-yes"] > .v-btn__content'
};

export const MODAL_SELECTORS = {
    CONFIRM_YES: '[data-cy="btn-yes"]'
};