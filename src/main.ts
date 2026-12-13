import * as fs from "fs/promises";
import * as path from "path";
import { AbstractHandler } from "./chain/AbstractHandler";
import { buildAccessLogChain } from "./chain/chains/AccessLogChain";
import { buildTransactionChain } from "./chain/chains/TransactionChain";
import { buildSystemErrorChain } from "./chain/chains/SystemErrorChain";
import { ProcessingMediator } from "./mediator/ProcessingMediator";
import { DataRecord, RecordType } from "./models/DataRecord";

const PROJECT_ROOT = path.resolve(__dirname, "..");
const INPUT_FILE = path.join(PROJECT_ROOT, "data", "records.json");
const OUTPUT_DIR = path.join(PROJECT_ROOT, "output");

/** Тип запису → фабрика ланцюга обробників. */
const handlerMap: Record<RecordType, () => AbstractHandler> = {
  access_log: buildAccessLogChain,
  transaction: buildTransactionChain,
  system_error: buildSystemErrorChain,
};

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

async function main(): Promise<void> {
  // 1. Зчитування вхідних даних
  const content = await fs.readFile(INPUT_FILE, "utf-8");
  const items: unknown = JSON.parse(content);
  if (!Array.isArray(items)) {
    throw new Error(`${INPUT_FILE} має містити JSON-масив`);
  }
  console.log(`[INFO] Завантажено записів: ${items.length}`);

  // 2. Обробка: кожен запис іде через свій ланцюг, результат — до посередника
  const mediator = new ProcessingMediator(OUTPUT_DIR);
  let successCount = 0;
  let rejectedCount = 0;

  for (const item of items) {
    // item — сирі дані з JSON, тому тип і структуру перевіряємо тут, а не вважаємо їх відомими.
    const type: unknown = (item as { type?: unknown } | null)?.type;

    if (type === undefined) {
      mediator.onRejected(item as DataRecord, "Missing required field 'type'");
      rejectedCount++;
      continue;
    }
    if (typeof type !== "string" || !Object.prototype.hasOwnProperty.call(handlerMap, type)) {
      mediator.onRejected(item as DataRecord, `Unknown record type '${String(type)}'`);
      rejectedCount++;
      continue;
    }

    let processed: DataRecord;
    try {
      processed = handlerMap[type as RecordType]().handle(item);
    } catch (err) {
      mediator.onRejected(item as DataRecord, errorMessage(err));
      rejectedCount++;
      continue;
    }

    mediator.onSuccess(processed);
    successCount++;
  }

  // 3. Запис результатів: файли створюються лише тут
  await mediator.finalize();

  console.log(`[INFO] Успішно оброблено: ${successCount}`);
  console.warn(`[WARN] Відхилено з помилками: ${rejectedCount}`);
  console.log(`[INFO] Звіт збережено у директорії output/`);
}

main().catch((err: unknown) => {
  console.error(`[ERROR] ${errorMessage(err)}`);
  process.exitCode = 1;
});
