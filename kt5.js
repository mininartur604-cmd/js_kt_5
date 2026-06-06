let phones = [ 
    '590.423.4568', 
    '650.124.7234', 
    '650.507.9879', 
    '011.44.1343.529268', 
    '011.44.1344.478968', 
    '011.44.1644.429267', 
    '11.44.1343.52', 
    '11.44.1643.52' 
];

let result1 = phones.map(phone => {
    let lastDotIndex = phone.lastIndexOf('.');
    let beforeLastDot = phone.slice(0, lastDotIndex + 1);
    let firstDigitAfterDot = phone[lastDotIndex + 1];
    return beforeLastDot + firstDigitAfterDot + '****';
});
console.log('Задание 1', result1);

let cards = [ 
    '4000 0012 0056 9499', 
    '4000 0013 5456 7379', 
    '4000 0014 1456 9869', 
    '4000 0015 3466 7859', 
    '4000 0016 3556 6899', 
    '4000 0017 4456 4699'
];

let result2 = cards.map(card => {
    let cleaned = card.replace(/\s/g, '');
    let firstFour = cleaned.slice(0, 4);
    let lastFour = cleaned.slice(-4);
    return firstFour + '*****' + lastFour;
});
console.log('Задание 2:', result2);

let prices = [ 
    'Цена товара - 1200$', 
    'Стоимость - 500$', 
    'Цена не определена', 
    '9999',
    'Ценовая категория - больше 300$',
    'Цена за услугу 500 EUR',
    '150$',
];

function getInfo(prices) {
    let startsWithPrice = prices.filter(price => price.startsWith('Цена')).length;
    let endsWithDollar = prices.filter(price => price.endsWith('$')).length;
    return [startsWithPrice, endsWithDollar];
}
console.log('Задание 3:', getInfo(prices));


function kingSayd(string) {
    if (string.startsWith('Король сказал:')) {
        console.log('Задача 4:', string);
    } else {
        console.log('Задача 4:', 'Король сказал: ' + string);
    }
}
kingSayd('сегодня хорошая погода');

function isFridayToday() {
    let today = new Date();
    let todayDay = today.getDay();
    
    if (todayDay === 5) {
        console.log('Задание 5: Сегодня пятница!');
    } else if (todayDay === 4) {
        console.log('Задание 5: Завтра пятница!');
    } else if (todayDay === 6) {
        console.log('Задание 5: Пятница была вчера');
    } else {
        let daysUntilFriday;
        if (todayDay < 5) {
            daysUntilFriday = 5 - todayDay;
        } else {
            daysUntilFriday = 5 + (7 - todayDay);
        }
        
        let dayWord = 'дней';
        if (daysUntilFriday === 1) {
            dayWord = 'день';
        } else if (daysUntilFriday >= 2 && daysUntilFriday <= 4) {
            dayWord = 'дня';
        }
        
        console.log(`Задание 5: Пятница будет через ${daysUntilFriday} ${dayWord}`);
    }
}
isFridayToday();