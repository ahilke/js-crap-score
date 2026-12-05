import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { describe, expect, test } from "@jest/globals";
import type { CoverageMapData } from "istanbul-lib-coverage";
import { getCrapReport } from "../../index.js";

const coverageFile = "test-data/esm/coverage/coverage-final.json";
const coveredSource = "if-else/fully-covered.ts";

describe("getCrapReport", () => {
    test("with a coverage file", async () => {
        const report = await getCrapReport({ testCoverage: coverageFile });
        expect(report[coveredSource].fullyCovered.statements.crap).toBe(2);
    });

    test("with a file URL", async () => {
        const report = await getCrapReport({ testCoverage: pathToFileURL(coverageFile) });
        expect(report[coveredSource].fullyCovered.statements.crap).toBe(2);
    });

    test("with an in-memory coverage map", async () => {
        const coverageMap: CoverageMapData = JSON.parse(await readFile(coverageFile, "utf-8"));
        const report = await getCrapReport({ testCoverage: coverageMap });
        expect(report[coveredSource].fullyCovered.statements.crap).toBe(2);
    });
});
