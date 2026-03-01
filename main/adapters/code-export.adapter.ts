import { promises as fs } from 'fs';
import * as path from 'path';

export class CodeExport {
  public constructor(
    private code: string,
    private workingDir: string,
  ) {
    // Ensure the working directory exists
    try {
      fs.access(this.workingDir);
    } catch {
      fs.mkdir(this.workingDir, { recursive: true });
    }
  }

  public save(path: string): boolean {
    const fullPath = path.join(this.workingDir, path);

    try {
      fs.writeFile(fullPath, this.code);
      return true;
    } catch {
      return false;
    }
  }

  public retrieve(path: string): boolean {
    const fullPath = path.join(this.workingDir, path);

    try {
      const data = fs.readFile(fullPath, 'utf8');
      this.code = data;
      return true;
    } catch {
      return false;
    }
  }
}
