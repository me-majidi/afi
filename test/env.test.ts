import { describe, expect, it } from "vitest";
import { getServerEnv } from "../lib/env";

describe("getServerEnv", () => {
  it("parses a valid environment", () => {
    const env = getServerEnv({
      ANTHROPIC_API_KEY: "sk-test",
      NODE_ENV: "test",
    });
    expect(env.ANTHROPIC_API_KEY).toBe("sk-test");
    expect(env.NODE_ENV).toBe("test");
  });

  it("defaults NODE_ENV to development", () => {
    const env = getServerEnv({ ANTHROPIC_API_KEY: "sk-test" });
    expect(env.NODE_ENV).toBe("development");
  });

  it("throws a clear error when ANTHROPIC_API_KEY is missing", () => {
    expect(() => getServerEnv({})).toThrowError(/ANTHROPIC_API_KEY/);
  });
});
