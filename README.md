# Design Patterns: ДЗ 11. Ланцюжок відповідальностей + Посередник

Утиліта обробляє масив записів із `data/records.json`. Кожен запис проходить ланцюг обробників (валідація та нормалізація), після чого посередник зберігає результат у файл свого формату. Запис із помилкою потрапляє в `output/rejected.jsonl` з описом причини.

## Встановлення і запуск

```bash
npm install
npm start            # те саме, що: npx ts-node src/main.ts
npm run typecheck    # перевірка типів без запуску
npm run build        # компіляція в dist/ (запуск: node dist/main.js)
```

Вхід: `data/records.json`. Результати: `output/` (створюється автоматично).

Приклад виводу:

```
[INFO] Завантажено записів: 41
[INFO] Успішно оброблено: 19
[WARN] Відхилено з помилками: 22
[INFO] Звіт збережено у директорії output/
```

## Структура

```
data/records.json          вхідні записи
output/                    результати запуску
src/
  main.ts                  точка входу: читання, цикл обробки, handlerMap, звіт
  models/DataRecord.ts     типи записів
  chain/
    AbstractHandler.ts     базовий клас ланцюга
    handlers/              окремі обробники (валідація / перетворення)
    chains/                функції збирання ланцюга для кожного типу
  mediator/
    ProcessingMediator.ts  посередник: маршрутизація результатів до writer-ів
    writers/               запис у файли: JSON, CSV, JSONL
```

## Патерни

### Ланцюжок відповідальностей (`src/chain/`)

- `AbstractHandler` зберігає посилання на наступний обробник (`setNext`). Метод `handle` викликає `process` поточного обробника, а результат передає далі.
- Обробник або повертає новий запис (вхідний об'єкт не змінює), або кидає `Error` з описом проблеми. Помилка перериває ланцюг.
- Порядок обробників важливий. Наприклад, `TimestampParser` стоїть першим, тому запис із поганим часом відхиляється раніше за інші перевірки.

| Тип | Ланцюг | Правила |
|---|---|---|
| `access_log` | TimestampParser → UserIdValidator → IpValidator | timestamp → ISO 8601 у UTC; userId — непорожній рядок (пробіли прибираються); ip — IPv4 |
| `transaction` | TimestampParser → AmountParser → CurrencyNormalizer | amount → число (рядок або число); currency — код ISO 4217 з трьох літер, у верхньому регістрі |
| `system_error` | TimestampParser → LevelValidator → MessageTrimmer | level ∈ {info, warning, critical}; message — без пробілів по краях, до 255 символів |

### Посередник (`src/mediator/`)

- `ProcessingMediator` є єдиною точкою, через яку результати потрапляють до збереження. `onSuccess(record)` передає запис writer-у за його `type`. `onRejected(record, error)` передає запис у `RejectedWriter`.
- Обробники не знають про файли, а writer-и не знають одне про одного. Кожен writer накопичує записи в пам'яті, а у `finalize()` записує файл. `finalize()` викликається один раз, після обробки всіх записів.
- Таблиця `routes` має тип `Record<RecordType, RecordWriter>`. Тому компілятор вимагає writer для кожного типу.

## Вихідні файли

| Файл | Формат | Вміст |
|---|---|---|
| `output/access_logs.json` | JSON-масив | `timestamp`, `userId`, `ip` |
| `output/transactions.csv` | CSV з заголовком | `timestamp,amount,currency`; amount з двома знаками після коми |
| `output/errors.jsonl` | JSON Lines | `timestamp`, `level`, `message` |
| `output/rejected.jsonl` | JSON Lines | `{"record": <оригінальний запис>, "error": "<причина>"}` |

Файли перезаписуються при кожному запуску, тож повторний запуск не створює дублікатів.

## Як додати новий тип запису

Далі як приклад використано тип `payment`.

1. **Модель.** У `src/models/DataRecord.ts` додайте значення до `RecordType`, створіть інтерфейс запису і включіть його в союз `DataRecord`.
2. **Обробники.** У `src/chain/handlers/` створіть класи, що наслідують `AbstractHandler`. У `process` кидайте `Error` при невалідних даних і повертайте новий об'єкт. Наявні обробники, наприклад `TimestampParser`, можна перевикористати.
3. **Ланцюг.** Створіть `src/chain/chains/PaymentChain.ts` з функцією `buildPaymentChain(): AbstractHandler`, яка з'єднує обробники через `setNext` і повертає перший.
4. **Writer.** Створіть `src/mediator/writers/PaymentWriter.ts` з методами `write(record)` і `finalize()`. Він накопичує записи, а `finalize()` пише файл.
5. **Посередник.** У `src/mediator/ProcessingMediator.ts` додайте поле для writer-а, запис у `routes` і виклик `finalize()` у `finalize()`.
6. **Точка входу.** У `src/main.ts` додайте `payment: buildPaymentChain` до `handlerMap`.
7. **Дані.** Додайте валідні й невалідні приклади до `data/records.json`.

Кроки 1, 5 і 6 типізовано через `Record<RecordType, ...>`. 


