import { writeFile, mkdir } from 'fs';
import path from 'path';

export function saveFile(filename: string, content: string, subDir: string | string[] = '') {
  subDir = Array.isArray(subDir) ? subDir : [subDir];
  let filePath = path.resolve(__dirname, ...subDir);
  createDirectory(filePath, () => {
    filePath = path.resolve(filePath, filename);

    writeFile(filePath, content, (err) => {
      if (err) {
        console.error('Error:', err);

        return;
      }

      console.log('File saved: ' + filePath);
    });
  });
}

export function createDirectory(directory: string, saveNew?: () => any) {
  mkdir(directory, { recursive: true }, (err) => {
    if (err) {
      console.error('Error:', err);

      return;
    }

    console.log('Directory created: ' + directory);

    if (saveNew) {
      saveNew();
    }
  });
}