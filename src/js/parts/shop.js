function itemCount() {
    const items = document.querySelectorAll('.shoppage__item');    // все крточки с товарами
    const arrItems = Array.from({ length: items.length }, () => ({ // массив объектов по каждой карточке - цена/количество
        name: "",
        cost: "",
        count: 0,
        summ: 0
    }));

    const overlay = document.querySelector('.overlay'),
        modalwin = document.querySelector('.modalshoporder'),
        modalPhone = document.querySelector('.modalshopphone'),
        warr = document.querySelector('.modalshoporder__panel-war'),
        startBtn = document.querySelector('.modalshoporder__panel-btn');

    function getCount() {
        let summ = 0;
        for (let i = 0; i < arrItems.length; i++) {
            summ += arrItems[i].count;
        }
        return summ;
    }

    items.forEach((it, i) => {
        arrItems[i].cost = +it.querySelector('.shoppage__cost').textContent;
        arrItems[i].name = it.querySelector('.shoppage__name').textContent;

        it.querySelectorAll('.shoppage__footer-btn').forEach(btn => {
            btn.addEventListener('click', (b) => {
                // нажимает "+"
                if (b.target.classList.contains('shoppage__footer-plus')) {
                    // сначала апдейтим массив, а потом на его основании - значения в карточках на экране
                    arrItems[i].count++;
                    // нажимаем "-"
                } else if (b.target.classList.contains('shoppage__footer-minus')) {
                    arrItems[i].count = Math.max(0, arrItems[i].count - 1);
                };
                // на основании данных из массива увеличиваем/уменьшаем счетчики товара в соответствующей карте товара
                arrItems[i].summ = arrItems[i].cost * arrItems[i].count;
                it.querySelector('.shoppage__footer-count').textContent = arrItems[i].count.toString();
                it.querySelector('.shoppage__footer-cost').textContent = arrItems[i].summ.toString();
                it.querySelectorAll('.shoppage__footer-count').forEach(n => {
                    n.textContent = arrItems[i].count.toString();
                });
            });
        });
    });

    ///// ТУТ УЖЕ РАБОТАЕМ С МОДАЛЬНЫМ ОКНОМ ЗАКАЗА

    // активируем окно заказа Gastro Shop
    const modalItems = modalwin.querySelectorAll('.modalshoporder__item');

    document.querySelector('.blogpage__link').addEventListener('click', () => {
        overlay.classList.remove('not-visible');
        overlay.classList.add('is-visible');
        modalwin.classList.remove('not-display');
        modalwin.classList.add('is-display');
        document.body.classList.add('modal-open'); // запрет прокрутки основного окна

        // активируем кнопку "Онлайн заказ" если сумма товаров больше 0
        if (getCount() > 0) {
            startBtn.classList.remove('modalshoporder__panel-btn_notactive');
            warr.classList.add('not-visible');
        } else {
            startBtn.classList.add('modalshoporder__panel-btn_notactive');
        }

        modalItems.forEach((it, i) => {
            it.querySelector('.modalshoporder__item-count').textContent = arrItems[i].count;
            it.querySelector('.modalshoporder__item-amount').textContent = arrItems[i].cost * arrItems[i].count;

            if (arrItems[i].count > 0) {
                it.classList.add('modalshoporder__item-active');
            }
        });

        document.querySelector('.modalshoporder__panel-count').textContent = arrItems.map(item => Number(item.count)).reduce((a, b) => a + b, 0);
        document.querySelector('.modalshoporder__panel-amount').textContent = arrItems.map(item => Number(item.cost)).reduce((a, b) => a + b, 0);
    });

    // если что-то меняется в модальном окне с карточками товаров
    document.querySelectorAll('.modalshoporder__item').forEach((btn, i) => {
        btn.addEventListener('click', (b) => {
            if (b.target.classList.contains('modalshoporder__item-minus')) {
                arrItems[i].count = Math.max(0, arrItems[i].count - 1);
            } else if (b.target.classList.contains('modalshoporder__item-plus')) {
                arrItems[i].count++;
            }
            arrItems[i].summ = arrItems[i].cost * arrItems[i].count;
            btn.querySelector('.modalshoporder__item-count').textContent = arrItems[i].count;
            btn.querySelector('.modalshoporder__item-amount').textContent = arrItems[i].summ;

            // освeтляем карточку если количество больше 0
            arrItems[i].count > 0 ? btn.classList.add('modalshoporder__item-active') : btn.classList.remove('modalshoporder__item-active');

            document.querySelector('.modalshoporder__panel-count').textContent = arrItems.map(item => Number(item.count)).reduce((a, b) => a + b, 0);
            document.querySelector('.modalshoporder__panel-amount').textContent = arrItems.map(item => Number(item.cost)).reduce((a, b) => a + b, 0);
            if (getCount() > 0) {
                warr.classList.add('not-visible');
                startBtn.classList.remove('modalshoporder__panel-btn_notactive');
            } else {
                startBtn.classList.add('modalshoporder__panel-btn_notactive');
            }

        });
    });

    // заказ по телефону
    document.querySelector('.modalshoporder__phone').addEventListener('click', () => {
        modalwin.classList.remove('is-display');
        modalwin.classList.add('not-display');
        modalPhone.classList.remove('not-display');
        modalPhone.classList.add('is-display');
    });

    // валидация заказа по номеру телефона
    const inputName = document.querySelector('#input-name'),
        inputPhone = document.querySelector('#input-phone'),
        boxName = document.querySelector('.order__input_name'),
        boxPhone = document.querySelector('.order__input_phone'),
        boxCond = document.querySelector('.order__conditions'),
        inputCond = boxCond.querySelector('input');

    document.querySelector('.modalshopphone__btn').addEventListener('click', (e) => {
        e.preventDefault();
        if (!inputName.validity.valid) {
            boxName.classList.add('input-error');
        }
        if (!inputPhone.validity.valid) {
            boxPhone.classList.add('input-error');
        }
        if (!inputCond.validity.valid) {
            boxCond.classList.add('input-error');
        }
        if (modalPhone.querySelector('form').checkValidity()) {
            modalPhone.classList.remove('is-display');
            modalPhone.classList.add('not-display');
            overlay.classList.remove('is-visible');
            overlay.classList.add('not-visible');
            document.body.classList.remove('modal-open');

            const formData = new FormData(modalPhone.querySelector('form'));
            console.log([...formData]); // выводим в консоль отправляемые данные
        }
    });

    inputName.addEventListener('input', () => {
        boxName.classList.remove('input-error');
    });
    inputPhone.addEventListener('input', () => {
        boxPhone.classList.remove('input-error');
    });

    // вызов договора
    document.querySelector('.terms').addEventListener('click', () => {
        document.querySelector('.modal__agr').classList.remove('not-display');
    });
    document.querySelector('.modal__agr-close').addEventListener('click', () => {
        document.querySelector('.modal__agr').classList.add('not-display');
    });

    // закрываем крестиком окно
    document.querySelector('.modalshoporder__close-box2').addEventListener('click', () => {
        modalwin.classList.remove('not-display');
        modalwin.classList.add('is-display');
        modalPhone.classList.remove('is-display');
        modalPhone.classList.add('not-display');
    });


    // закрываем крестиком окно
    document.querySelector('.modalshoporder__close-box').addEventListener('click', () => {
        modalwin.classList.remove('is-display');
        modalwin.classList.add('not-display');
        overlay.classList.remove('is-visible');
        overlay.classList.add('not-visible');
        document.body.classList.remove('modal-open');

        // при закрытии модального окна обновляем каждую карточку товара в основном окне конфет
        items.forEach((it, i) => {
            it.querySelector('.shoppage__footer-count').textContent = arrItems[i].count.toString();
            it.querySelector('.shoppage__footer-cost').textContent = arrItems[i].summ.toString();
        });
    });

    // модальное окно заказа (как на основной странице)
    startBtn.addEventListener('click', () => {
        if (document.querySelector('.modalshoporder__panel-count').textContent == '0') {
            warr.classList.remove('not-visible');
        } else {
            modalwin.classList.remove('is-display');
            modalwin.classList.add('not-display');
            document.querySelector('.modalorder').classList.remove('not-display');

            document.querySelectorAll('.modalorder_rightbox .modalorder_mand').forEach((e, i) => {
                if (i == 1 || i == 3) {
                    e.classList.remove('modalorder_mand');
                }
            });

            import('/src/js/parts/order.js').then(({ putOrder }) => {   // динамический импорт по необходимости
                putOrder();
            })
        }

    });

    const order = document.querySelector('.modalorder');
    document.querySelector('.modalorder_close').addEventListener('click', () => {
        modalwin.classList.add('is-display');
        modalwin.classList.remove('not-display');
        order.classList.remove('is-display');
        order.classList.add('not-display');
    });
}

export { itemCount };