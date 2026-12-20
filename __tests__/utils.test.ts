import { jest } from "@jest/globals";

const getExecOutput =
  jest.fn<() => Promise<{ exitCode: number; stdout: string; stderr: string }>>();
jest.unstable_mockModule("@actions/exec", () => ({ getExecOutput }));

const { compareVersions, getVersions } = await import("../src/utils.js");

describe("compareVersions", () => {
  it("compares parts numerically", () => {
    expect(compareVersions("0.10.0", "0.9.0")).toBeGreaterThan(0);
    expect(compareVersions("0.9.0", "0.10.0")).toBeLessThan(0);
    expect(compareVersions("1.0.0", "0.99.99")).toBeGreaterThan(0);
    expect(compareVersions("0.7.10", "0.7.9")).toBeGreaterThan(0);
    expect(compareVersions("0.7.6", "0.7.6")).toBe(0);
  });
});

describe("getVersions", () => {
  it("returns versions sorted oldest to newest, skipping prereleases", async () => {
    const tags = ["v0.9.0", "v0.10.0", "v0.10.1-rc.1", "v0.7.6", "v0.10.1", "v0.9.12"];
    getExecOutput.mockResolvedValue({
      exitCode: 0,
      stdout: tags.map((t, i) => `${i}abc\trefs/tags/${t}\n`).join(""),
      stderr: "",
    });

    expect(await getVersions()).toEqual(["0.7.6", "0.9.0", "0.9.12", "0.10.0", "0.10.1"]);
  });
});
