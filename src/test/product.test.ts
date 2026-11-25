import { describe, expect, it } from "vitest";
import { product } from "@/lib/product";

describe("Product availability and pricing", () => {
  it("offers the specified capabilities now", () => {
    expect(product.liveFeatures).toEqual([
      "brain-dump",
      "clear-reading",
      "next-action",
      "channel-drafts",
      "account-memory",
      "nd-model",
      "opt-in-adaptation",
      "telegram",
      "multilingual",
      "byok",
      "managed-models",
      "scheduling",
    ]);
  });
  it("offers scheduled posts live and keeps only auto-posting upcoming", () => {
    expect(product.liveFeatures).toContain("scheduling");
    expect(product.upcomingFeatures).toEqual(["cross-platform-auto-posting"]);
    for (const feature of product.upcomingFeatures)
      expect(product.liveFeatures).not.toContain(feature);
  });
  it("is free to start with only premium model access paywalled", () => {
    expect(product.freeToStart).toBe(true);
    expect(product.paywall).toBe("premium-model-access");
  });
  it("points free-start buttons at the live app", () => {
    expect(product.appUrl).toBe("https://creator-os-source.vercel.app/");
  });
  it("includes three days of free access", () => {
    expect(product.freeTrialDays).toBe(3);
  });
  it("offers a three dollar USD credit pack", () => {
    expect(product.creditPackPrice).toBe(3);
    expect(product.currency).toBe("USD");
  });
  it("offers both packs and a one-time payment without an invented amount", () => {
    expect(product.paymentOptions).toEqual(["credit-pack", "one-time"]);
    expect(product.paidPrice).toBeNull();
  });
  it("keeps adaptation opt-in", () => {
    expect(product.adaptationDefault).toBe(false);
  });
  it("supports the five specified draft channels", () => {
    expect(product.draftChannels).toEqual(["LinkedIn", "Instagram", "TikTok", "Pinterest", "X"]);
  });
});
