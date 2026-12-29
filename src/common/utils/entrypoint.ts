import { realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";

/**
 * Modülün doğrudan çalıştırılan betik olup olmadığını belirler.
 *
 * npm, `bin` girdilerini `node_modules/.bin` altında sembolik bağlantı olarak kurar. Node.js `import.meta.url`
 * değerini gerçek yola çözer, `process.argv[1]` ise bağlantı yolunu taşır. Bu yüzden karşılaştırma gerçek yol
 * üzerinden yapılır.
 */
export function isEntrypoint(moduleUrl: string, scriptPath: string | undefined = process.argv[1]): boolean {
    if (!scriptPath) {
        return false;
    }
    try {
        return moduleUrl === pathToFileURL(realpathSync(scriptPath)).href;
    } catch {
        return false;
    }
}
