# Аудит локаторів і DOM Tasteorama


## Крок 2. Пріоритет атрибутів: форма входу

| Елемент | Доступні атрибути | Пріоритет за шкалою | Обраний локатор | Коментар |
| --- | --- | --- | --- | --- |
| Поле Email | id="email", type="email", name="email", placeholder="email@gmail.com", class | 2 - унікальний id | #email | Обрано id,оскільки data-testid відсутній,а селектор знаходить рівно один елемент. |
| Поле Password | id="password", type="password", name="password", placeholder="********", class | 2 - унікальний id | #password | Обрано id,оскільки data-testid відсутній,а селектор знаходить рівно один елемент. |
| Кнопка Login | type="submit", class | 4 - тимчасовий локатор | button[type="submit"] | Обрано атрибут type,оскільки data-testid та id відсутні,а селектор знаходить 1 елемент. |

### Висновок
Усі три селектори знаходять по одному елементу на сторінці входу.


## Крок 3. DOM-дерево карток рецептів: три питання і комбінатор

### Чекліст читання DOM-дерева
 
| Питання | Результат |
| --- | --- |
| Скільки однакових сусідів? | 12 карток article в одному контейнері, 11 сусідів для кожної картки. |
| Як знайти картку Madeira Cake? | За зображенням img[alt="Madeira Cake"] всередині article. |
| Кнопка збереження є прямою дитиною article? | Ні, вона вкладена глибше через div. |
| Скільки кнопок збереження? | 12 |
| Чи унікальний data-testid кнопки? | Ні, знаходить 12 елементів. |
 
### Перевірка комбінаторів
 
| Пара | Комбінатор | Перевірка в Console | Результат |
| --- | --- | --- | --- |
| Картка → назва рецепта | > (прямий нащадок) | `document.querySelectorAll('article > [data-testid="Recipe title"]').length` | 0 |
| Картка → назва рецепта | Пробіл (нащадок) | `document.querySelectorAll('article [data-testid="Recipe title"]').length` | 12 |
| Картка → кнопка збереження | > (прямий нащадок) | `document.querySelectorAll('article > [data-testid="Save recipe button"]').length` | 0 |
| Картка → кнопка збереження | Пробіл (нащадок) | `document.querySelectorAll('article [data-testid="Save recipe button"]').length` | 12 |
 
### Перевірка унікальності

| Перевірка | Команда в Console | Результат |
| --- | --- | --- |
| Кількість карток рецептів | `document.querySelectorAll('article').length` | 12 |
| Кількість кнопок збереження | `document.querySelectorAll('[data-testid="Save recipe button"]').length` | 12 |
| Зображення Madeira Cake | `document.querySelectorAll('img[alt="Madeira Cake"]').length` | 1 |
| Кнопка збереження Madeira Cake | `document.querySelectorAll('article:has(img[alt="Madeira Cake"]) [data-testid="Save recipe button"]').length` | 1 |

### Висновок
На сторінці знайдено 12 карток рецептів.

Назва рецепта та кнопка збереження не є прямими дітьми article,
тому комбінатор > не знаходить ці елементи.

Комбінатор пробіл знаходить їх, оскільки вони вкладені глибше.

data-testid кнопок збереження повторюється 12 разів.
Щоб знайти кнопку конкретного рецепта, потрібно спочатку
знайти відповідну картку, а потім кнопку всередині неї.
 

## Крок 4. DevTools-діагностика: сценарій «неправильний пароль»

**Сценарій:** email `goit@gmail.com` і неправильний пароль, натиснула Login.

| Перевірка | Результат |
| ---|---|
| Повідомлення про помилку | `UnauthorizedError` |
| CSS-селектор | `.Toastify__toast--error` |
| Перевірка через Console | `$$('.Toastify__toast--error').length` → `1` |
| Червоні помилки в Console | Є: `401 Unauthorized` |
| Жовті попередження | Не виявлено |
| Запит у Network | `POST http://localhost:4040/api/auth/login` |
| Статус запиту | `401 Unauthorized` |
| Час запиту | `91.58 ms` |

### Висновок
Після введення неправильного пароля з'явилося повідомлення `UnauthorizedError`. 
Селектор знайшов один елемент. 
У Network запит повернув статус `401` за `91.58 ms`.


## Крок 5. CSS-селектори реєстрації: атрибути, комбінатори, псевдокласи

| Перевірка | Команда в Console | Результат |
| --- | --- | --- |
| Усі поля пароля | `$$('input[type="password"]').length` | 2 |
| Поле Password за id | `$$('#password').length` | 1 |
| Чекбокс усередині label (>) | `$$('label[for="terms"] > input[type="checkbox"]').length` | 1 |
| Сусідній елемент після чекбокса (+) | `$$('input#terms + span').length` | 1 |
| Чекбокс до кліку (:checked) | `$$('#terms:checked').length` | 0 |
| Чекбокс після кліку (:checked) | `$$('#terms:checked').length` | 1 |
| Неактивні кнопки (:disabled) | `$$('button:disabled').length` | 1 |
| Кнопка previous page | `$$('button[aria-label="previous page"]:disabled').length` | 1 |

### Висновок
На сторінці реєстрації знайдено 2 поля пароля, але за id можна вибрати одне. 
Комбінатори `>` і `+` знаходять потрібні елементи. 

Псевдоклас `:checked` показав 0 до кліку та 1 після кліку.

На головній сторінці знайдено 1 неактивну кнопку-стрілку пагінації `previous page`.
Кнопка `Reset filters` у вибірку не потрапила.


## Підсумкова таблиця

| Елемент | Сторінка | Обраний CSS-селектор | Чому саме він |
| --- | --- | --- | --- |
| Поле Email | Login | `#email` | Унікальний id,знаходить 1 елемент. |
| Поле Password | Login | `#password` | Унікальний id,знаходить 1 елемент. |
| Кнопка Login | Login | `button[type="submit"]` | Знаходить 1 кнопку входу. |
| Картка Madeira Cake | Recipes | `article:has(img[alt="Madeira Cake"])` | Дозволяє знайти картку за назвою рецепта в alt зображення. |
| Кнопка збереження Madeira Cake | Recipes | `article:has(img[alt="Madeira Cake"]) [data-testid="Save recipe button"]` | Знаходить 1 кнопку збереження конкретного рецепта. |
| Повідомлення про помилку | Login | `.Toastify__toast--error` | Знаходить 1 повідомлення про помилку під час його появи. |
| Поле Password | Register | `#password` | Знаходить 1 поле замість двох. |
| Чекбокс погодження | Register | `label[for="terms"] > input[type="checkbox"]` | Знаходить чекбокс усередині label. |
| Сусідній елемент чекбокса | Register | `input#terms + span` | Знаходить span одразу після чекбокса. |
| Позначений чекбокс | Register | `#terms:checked` | Знаходить чекбокс,коли встановлена галочка. |
| Кнопка previous page | Recipes | `button[aria-label="previous page"]:disabled` | Знаходить 1 неактивну кнопку пагінації. |
