# Домашнє завдання до Теми Поведінкові патерни Ітератор та Шаблонний метод

# Реалізація патерну Шаблонний метод

## Опис завдання

У цьому домашньому завданні вам необхідно реалізувати експорт користувацької статистики, використовуючи патерн Шаблонний метод. Ви повинні виокремити загальний алгоритм експорту у базовому класі, залишивши деталі форматування у конкретних підкласах.

Дані користувачів мають бути завантажені з API `https://jsonplaceholder.typicode.com/users`. Система повинна підтримувати експорт у три формати: CSV, JSON та XML.

Завдання має на меті навчити вас:

- виокремлювати сталі етапи алгоритму;
- інкапсулювати алгоритм у базовому класі;
- реалізовувати варіативну поведінку через абстрактні та hook-методи.

# Реалізація ітераторів для експортованих файлів

## Опис завдання

Після реалізації експорту користувачів у формати CSV, JSON та XML, необхідно створити окремі ітератори для обходу даних, збережених у цих файлах.

Ітератори повинні надавати послідовний обхід елементів, інкапсулюючи логіку читання та парсингу файлів.

Мета цієї частини завдання:

- навчитися створювати власні ітератори для різних джерел даних;
- практикувати інкапсуляцію обходу структури даних;
- продемонструвати розуміння протоколу ітераторів.

Структура проєкту:

```
/
└── src/
    ├── exporters/
    │   ├── DataExporter.ts     # Базовий клас з шаблонним методом
    │   ├── CsvExporter.ts      # Експорт у CSV
    │   ├── JsonExporter.ts     # Експорт у JSON
    │   └── XmlExporter.ts      # Експорт у XML
    ├── iterators/
    │   ├── CsvIterator.ts
    │   ├── JsonIterator.ts
    │   └── XmlIterator.ts
    ├── data/
    │   └── UserData.ts         # Тип даних користувачів
    ├── main-iterate.ts
    └── main.ts
```

## Як працює експорт

`DataExporter.export()` починає з `load()`, який завантажує користувачів із JSONPlaceholder. Далі `transform()` залишає поля `id`, `name`, `email`, `phone` і сортує записи за іменем. Кроки `beforeRender()`, `render()`, `afterRender()` та `save()` готують і зберігають результат у цьому порядку. `XmlExporter` використовує `afterRender()`, щоб додати в кінець файлу коментар із часом генерації.

Щоб додати формат, створіть підклас `DataExporter`, реалізуйте `render()` і `save()` та додайте його екземпляр до списку `exporters` у `src/main.ts`. За потреби перевизначте `beforeRender()` або `afterRender()`.

## Як працюють ітератори

`CsvIterator`, `JsonIterator` та `XmlIterator` приймають шлях до файлу, читають і розбирають його в конструкторі. Метод `[Symbol.iterator]()` дозволяє обійти записи через `for...of` у порядку збереження. CSV підтримує поля з комами, лапками й переносами рядків. XML підтримує порожні списки, а також списки з одним чи кількома користувачами.

## Запуск

Команди запускаються з кореня проєкту.

```bash
npm install
npm start
npm run iterate
```

`npm start` запускає `npx ts-node ./src/main.ts` і створює `dist/users.csv`, `dist/users.json` та `dist/users.xml`. Для цього потрібен доступ до API JSONPlaceholder. `npm run iterate` запускає `npx ts-node ./src/main-iterate.ts`, читає ці файли з `dist/` і виводить записи в консоль.

## Очікуваний результат експорту

**`users.csv`**

```css
id,name,email,phone
5,Chelsey Dietrich,Lucio_Hettinger@annie.ca,(254)954-1289
10,Clementina DuBuque,Rey.Padberg@karina.biz,024-648-3804
...
```

**`users.json`**

```json
[
  {
    "id": 5,
    "name": "Chelsey Dietrich",
    "email": "Lucio_Hettinger@annie.ca",
    "phone": "(254)954-1289"
  },
  {
    "id": 10,
    "name": "Clementina DuBuque",
    "email": "Rey.Padberg@karina.biz",
    "phone": "024-648-3804"
  },
  {
    "id": 3,
    "name": "Clementine Bauch",
    "email": "Nathan@yesenia.net",
    "phone": "1-463-123-4447"
  },
  ...
]
```

**`users.xml`**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<users>
  <user>
    <id>5</id>
    <name>Chelsey Dietrich</name>
    <email>Lucio_Hettinger@annie.ca</email>
    <phone>(254)954-1289</phone>
  </user>
  <user>
    <id>10</id>
    <name>Clementina DuBuque</name>
    <email>Rey.Padberg@karina.biz</email>
    <phone>024-648-3804</phone>
  </user>
  <user>
    <id>3</id>
    <name>Clementine Bauch</name>
    <email>Nathan@yesenia.net</email>
    <phone>1-463-123-4447</phone>
  </user>
  ...
</users>
<!-- Експорт згенеровано: 2024-04-28T18:00:30.123Z -->
```

## Очікуваний результат src\main-iterate.ts

Після запуску ітератора для кожного файлу у консолі мають виводитись об'єкти типу `UserData`, наприклад:

```bash
--- CSV ---
{
  id: 5,
  name: 'Chelsey Dietrich',
  email: 'Lucio_Hettinger@annie.ca',
  phone: '(254)954-1289'
}
{
  id: 10,
  name: 'Clementina DuBuque',
  email: 'Rey.Padberg@karina.biz',
  phone: '024-648-3804'
}
...
```

Для всіх трьох форматів CSV, JSON, XML обхід повинен працювати однаково — по одному користувачу за ітерацію.
