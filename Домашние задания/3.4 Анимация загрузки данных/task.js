const items = document.querySelector('#items');
const loader = document.querySelector('#loader');

fetch('https://students.netoservices.ru/nestjs-backend/slow-get-courses')
    .then(response => response.json())
    .then(data => {
        const currencies = Object.values(data.response.Valute);

        currencies.forEach(currency => {
            const item = document.createElement('div');
            item.classList.add('item');

            const code = document.createElement('div');
            code.classList.add('item__code');
            code.textContent = currency.CharCode;

            const value = document.createElement('div');
            value.classList.add('item__value');
            value.textContent = currency.Value;

            const currencyName = document.createElement('div');
            currencyName.classList.add('item__currency');
            currencyName.textContent = 'руб.';

            item.appendChild(code);
            item.appendChild(value);
            item.appendChild(currencyName);

            items.appendChild(item);
        });

        loader.classList.remove('loader_active');
    });