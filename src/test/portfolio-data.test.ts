import { describe, expect, it } from "vitest";
import {
  ABOUT_BIO,
  certifications,
  education,
  experiences,
  filterProjects,
  projects,
  skillGroups,
  toProjectFilter,
} from "@/lib/portfolio-data";

describe("project filter tabs", () => {
  it("All shows every project", () => {
    expect(filterProjects("all").map((p) => p.title)).toEqual([
      "InvenTrack",
      "Cloud Cost Optimization Dashboard",
      "15-Day AWS & Docker Infrastructure Lab",
      "Face Detection Smart System",
    ]);
  });

  it("AWS / Cloud shows only the cloud projects", () => {
    expect(filterProjects("cloud").map((p) => p.title)).toEqual([
      "Cloud Cost Optimization Dashboard",
      "15-Day AWS & Docker Infrastructure Lab",
    ]);
  });

  it("Software / AI shows only the software projects", () => {
    expect(filterProjects("software").map((p) => p.title)).toEqual([
      "InvenTrack",
      "Face Detection Smart System",
    ]);
  });

  it("falls back to All for an unknown filter in the address", () => {
    expect(toProjectFilter("nonsense")).toBe("all");
    expect(toProjectFilter(undefined)).toBe("all");
  });
});

describe("content rules", () => {
  it("never mentions cybersecurity", () => {
    const everything = JSON.stringify({
      projects,
      experiences,
      skillGroups,
      certifications,
      education,
      ABOUT_BIO,
    });
    expect(everything.toLowerCase()).not.toContain("cyber");
  });
});

const fileFor = (name: string) =>
  certifications
    .find((c) => c.name === name)
    ?.certificateUrl?.split("/")
    .pop();

describe("certificate links", () => {
  it("shows only the three certifications the owner chose", () => {
    expect(certifications.map((c) => c.name)).toEqual([
      "Programming in Java (Elite)",
      "Introduction to Internet of Things (Elite - 83%)",
      "AWS Academy Graduate - Cloud Foundations",
    ]);
  });

  it("each certificate opens from its own card", () => {
    expect(fileFor("AWS Academy Graduate - Cloud Foundations")).toBe(
      "aws-academy-cloud-foundations.pdf",
    );
    expect(fileFor("Programming in Java (Elite)")).toBe("nptel-programming-in-java.pdf");
    expect(fileFor("Introduction to Internet of Things (Elite - 83%)")).toBe(
      "nptel-internet-of-things.pdf",
    );
  });
});
