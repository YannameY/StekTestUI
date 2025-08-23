
import './commands';

Cypress.on('uncaught:exception', (err) => {
    // игнорируем конкретные сообщения
    if (err.message && err.message.includes('Cannot access')) {
        return false; // предотвращает падение теста
    }
});


Cypress.on('uncaught:exception', (err, runnable) => {
    // Игнорируем ошибки querySelector
    if (err.message.includes('querySelector') || err.message.includes('t.querySelector')) {
        console.log('Ignoring application error:', err.message);
        return false; // предотвращаем падение теста
    }
    // Все остальные ошибки пропускаем
    return true;
});