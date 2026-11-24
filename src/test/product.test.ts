import { describe, expect, it } from "vitest";
import { product } from "@/lib/product";

describe("Product availability and pricing", () => {
  it("offers the specified capabilities now", () => {
    expect(product.liveFeatures).toEqual([
      "brain-dump",
      "mind-map",
      "cognitive-insights",
      "telegram",
      "multilingual",
      "local-first",
      "byok",
      "managed-models",
    ]);
  });
  it("keeps scheduling and auto-posting upcoming, not live", () => {
    expect(product.upcomingFeatures).toEqual(["scheduling", "cross-platform-auto-posting"]);
    for (const feature of product.upcomingFeatures)
      expect(product.liveFeatures).not.toContain(feature);
  });
  it("is free to start with only premium model access paywalled", () => {
    expect(product.freeToStart).toBe(true);
    expect(product.paywall).toBe("premium-model-access");
  });
  it("points free-start buttons at the live app", () => {
    expect(product.appUrl).toBe("https://creatoros.indigos.uk/");
  });
});
