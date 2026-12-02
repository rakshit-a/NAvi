import { describe, it, expect } from "vitest";
import { matchAnswer } from "@/lib/assist/match";

describe("matchAnswer", () => {
  it("answers the router restart follow-up", () => {
    expect(matchAnswer("What should I do if restarting the router doesn't work?")?.answer).toMatch(/technical escalation request/);
  });
  it("returns null for unsupported questions so the fallback shows", () => {
    expect(matchAnswer("What's the weather tomorrow?")).toBeNull();
  });
});
