import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactSection } from "./ContactSection";
import { contactInfo } from "./contact-data";

describe("ContactSection navigation", () => {
  it("opens the location link in the same tab", () => {
    render(<ContactSection />);

    const locationLink = screen.getByRole("link", { name: /Ubicación/i });

    expect(locationLink).toHaveAttribute("href", contactInfo.mapsUrl);
    expect(locationLink).not.toHaveAttribute("target", "_blank");
  });

  it("keeps every contact link in the same tab", () => {
    const { container } = render(<ContactSection />);

    const links = Array.from(container.querySelectorAll("a"));

    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).not.toHaveAttribute("target", "_blank");
    }
  });
});
