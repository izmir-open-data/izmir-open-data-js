import { mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { isEntrypoint } from "../src/common/utils/entrypoint.js";

describe("isEntrypoint", () => {
    let dir: string;
    let script: string;
    let link: string;

    beforeAll(() => {
        dir = realpathSync(mkdtempSync(path.join(tmpdir(), "izmir-entrypoint-")));
        script = path.join(dir, "index.js");
        link = path.join(dir, "izmir-cli");
        writeFileSync(script, "");
        symlinkSync(script, link);
    });

    afterAll(() => rmSync(dir, { recursive: true, force: true }));

    it("doğrudan çalıştırılan betiği tanır", () => {
        expect(isEntrypoint(pathToFileURL(script).href, script)).toBe(true);
    });

    it("npm bin sembolik bağlantısı üzerinden çalıştırılan betiği tanır", () => {
        expect(isEntrypoint(pathToFileURL(script).href, link)).toBe(true);
    });

    it("içe aktarılan modül, eksik veya geçersiz betik yolu için false döner", () => {
        const url = pathToFileURL(script).href;
        expect(isEntrypoint(url, path.join(dir, "baska.js"))).toBe(false);
        expect(isEntrypoint(pathToFileURL(path.join(dir, "modul.js")).href, script)).toBe(false);
        expect(isEntrypoint(url, "")).toBe(false);
    });
});
