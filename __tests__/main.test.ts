import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";

//const { run } = await import('../src/main.js')

describe("main.ts", () => {
  beforeEach(() => {});

  afterEach(() => {
    vi.resetAllMocks();
  });

  it("null", async () => {
    expect(true).toBe(true);
  });
});
