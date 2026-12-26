const stats_button = document.getElementById('char_button');
const invent_button = document.getElementById('invent_button');

const inventory = document.querySelector('.inventory');
const stats = document.querySelector('.stats');

stats.classList.remove('hidden');

invent_button.addEventListener('click', () => {
    inventory.classList.remove('hidden');
    stats.classList.add('hidden');
});

stats_button.addEventListener('click', () => {
    stats.classList.remove('hidden');
    inventory.classList.add('hidden');
});

const select_char = document.querySelector('.chose_character');
const char_name = document.querySelector('.description h2');

const sila = document.getElementById('sila');
const lovkost = document.getElementById('lovkost');
const intell = document.getElementById('intell');

const main_card = document.querySelector('.description');

select_char.addEventListener('change', () => {

    main_card.classList.remove('warrior', 'wizard', 'bandit');

    if (select_char.value === 'wizard') {
        char_name.textContent = 'Магистр';
        sila.textContent = 'Сила: 5';
        lovkost.textContent = 'Ловкость: 10';
        intell.textContent = 'Интеллект: 18';

        main_card.classList.add('wizard');
    }

    else if (select_char.value === 'warrior') {
        char_name.textContent = 'Громила';
        sila.textContent = 'Сила: 15';
        lovkost.textContent = 'Ловкость: 8';
        intell.textContent = 'Интеллект: 3';

        main_card.classList.add('warrior');
    }

    else {
        char_name.textContent = 'Тень';
        sila.textContent = 'Сила: 10';
        lovkost.textContent = 'Ловкость: 20';
        intell.textContent = 'Интеллект: 8';

        main_card.classList.add('bandit');
    }
});

const take_a_task_button = document.getElementById('take_a_task');
const exp_amount = document.getElementById('exp_amount');

let xp = 0;

take_a_task_button.addEventListener('click', () => {
    xp += 10;
    exp_amount.textContent = xp;
});

const obscure = document.querySelector('.obscure');
const quest_notice = document.getElementById('quest_notice');
const close_tab = document.getElementById('close_tab');

quest_notice.addEventListener('click', () => {
    obscure.classList.remove('hidden');
});

close_tab.addEventListener('click', () => {
    obscure.classList.add('hidden');
})