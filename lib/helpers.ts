import { readFile } from 'node:fs/promises'

export async function loadFile(path: string): Promise<string | Error | undefined> {
  try {
    return readFile(path, 'ascii')
  } catch (err: any) {
    if (err.code === "ENOENT") {
      console.error("File not found")
    } else {
      return err
    }
  }
}

