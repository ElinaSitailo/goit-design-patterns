import * as fs from "fs";
import * as path from "path";
import { DirectoryReport } from "./DirectoryReport";

export class DirectoryAnalyzer {
  analyze(dirPath: string): DirectoryReport {
    const report: DirectoryReport = {
      files: 0,
      directories: 0,
      totalSize: 0,
      extensions: {},
    };

    const items = fs.readdirSync(dirPath);
    for (const item of items) {
      const fullPath = path.join(dirPath, item);
      const stats = fs.statSync(fullPath);

      if (stats.isDirectory()) {
        report.directories++;
        const subReport = this.analyze(fullPath);
        report.files += subReport.files;
        report.directories += subReport.directories;
        report.totalSize += subReport.totalSize;
        for (const [ext, count] of Object.entries(subReport.extensions)) {
          report.extensions[ext] = (report.extensions[ext] || 0) + count;
        }
      } else {
        report.files++;
        report.totalSize += stats.size;
        const ext = path.extname(item);
        report.extensions[ext] = (report.extensions[ext] || 0) + 1;
      }
    }

    return report;
  }
}
