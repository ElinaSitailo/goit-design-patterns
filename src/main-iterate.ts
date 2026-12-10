import { exportFiles } from './data/exportFiles';
import { CsvIterator } from './iterators/CsvIterator';
import { JsonIterator } from './iterators/JsonIterator';
import { XmlIterator } from './iterators/XmlIterator';

console.log('--- CSV ---');
for (const user of new CsvIterator(exportFiles.csv)) {
    console.log(user);
}

console.log('--- JSON ---');
for (const user of new JsonIterator(exportFiles.json)) {
    console.log(user);
}

console.log('--- XML ---');
for (const user of new XmlIterator(exportFiles.xml)) {
    console.log(user);
}
