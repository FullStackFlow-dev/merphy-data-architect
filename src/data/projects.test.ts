import { describe, expect, it } from "vitest";
import { getProject, getProjectLinks, projects } from "./projects";

describe("Pending project destinations", () => {
  it("uses the official DWI GitHub repository and its listed deployment", () => {
    const project = getProject("dakar-weather-intelligence");
    if (!project) throw new Error("DWI project missing");
    expect(getProjectLinks(project)).toEqual({ github: "https://github.com/FullStackFlow-dev/Dakar-Weather-Intelligence_-DWI-", demo: "https://dakar-weather-intelligence.vercel.app" });
  });
  it("uses supplied official URLs without substituting destinations", () => {
    const project = getProject("mobilite-urbaine-senegal");
    if (!project) throw new Error("Mobility project missing");
    expect(getProjectLinks(project).github).toBe("https://github.com/merphy-mademba/Mirah-BI-Urban-Mobility-Analytics");
  });
});
describe("Projects added to the portfolio", () => {
  it.each([
    ["forgebox-database-studio", "ForgeBox-database-studio", "https://forgebox-database-studio.vercel.app"],
    ["nexusdev-blog-tech", "NexusDev-Blog-Tech", "https://nexus-dev-blog-tech.vercel.app/"],
    ["artenova-design-prod", "Artenova-Design-Prod", "https://artenova-design-prod.vercel.app"],
    ["awsd-humanitarian-incident-intelligence", "AWSD-Humanitarian-Incident-Intelligence", undefined],
    ["ai-usage-impact-intelligence", "AI-Usage-and-Impact-Intelligence-Platform-V1", undefined],
    ["global-api-intelligence-platform", "Global-API-Intelligence-Platform", undefined],
  ])("keeps exact repository and available demo for %s", (slug, repository, demo) => {
    const project = getProject(slug!);
    if (!project) throw new Error(`Project missing: ${slug}`);
    expect(getProjectLinks(project)).toEqual({ github: `https://github.com/FullStackFlow-dev/${repository}`, demo });
    expect(projects.filter((item) => item.slug === slug)).toHaveLength(1);
  });
  it.each([
    ["wal-transit-engine", "https://github.com/FullStackFlow-dev/WAL-Transit-Engine-West-Africa-Logistics-Transit-Engine-"],
    ["artenova-shop", "https://github.com/FullStackFlow-dev/Projet-Site-E-commerce-ArteNova-Shop"],
    ["mirah-bi-urban-mobility-analytics", "https://github.com/FullStackFlow-dev/Urban-Mobility-Analytics"],
    ["mirah-bi-test-platform", "https://github.com/FullStackFlow-dev/MIRAH-BI-Test-Platform"],
  ])("keeps the supplied repository for %s", (slug, githubUrl) => {
    const project = getProject(slug);
    if (!project) throw new Error(`Project missing: ${slug}`);
    expect(project.status).toBe("En développement");
    expect(getProjectLinks(project).github).toBe(githubUrl);
  });

  it("keeps the existing ArtéNova demo destination", () => {
    const project = getProject("artenova-shop");
    if (!project) throw new Error("ArtéNova project missing");
    expect(getProjectLinks(project).demo).toBe("https://artenova-shoponline.vercel.app");
  });

  it("does not introduce an AI or machine-learning skills category", async () => {
    const { skills } = await import("./profile");
    expect(Object.keys(skills).some((category) => /\bIA\b|machine learning/i.test(category))).toBe(false);
  });

  it("preserves the existing project records", () => {
    expect(getProject("dakar-weather-intelligence")).toBeDefined();
    expect(getProject("mobilite-urbaine-senegal")).toBeDefined();
  });
});
