import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";
import type { ReactNode } from "react";

const mocks = vi.hoisted(() => ({
  slug: "mantralayam",
}));

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: { component: React.ComponentType }) => ({
    options,
    useParams: () => ({ slug: mocks.slug }),
  }),
  Link: ({ children, to, ...props }: { children: ReactNode; to: string }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
  notFound: () => new Error("Not found"),
  useRouter: () => ({ invalidate: vi.fn() }),
  useLocation: ({ select }: { select: (location: { pathname: string }) => unknown }) =>
    select({ pathname: `/projects/${mocks.slug}` }),
}));

vi.mock("gsap", () => ({
  gsap: {
    context: (cb: () => void) => {
      cb();
      return { revert: vi.fn() };
    },
    fromTo: vi.fn(),
  },
}));

import { Route } from "@/routes/projects_.$slug";

afterEach(cleanup);

describe("Project details metadata list", () => {
  it.each([
    ["mantralayam", "UVB Conventions"],
    ["kishore-jain-duplex", "Kishore Jain Duplex"],
    ["naksthravnam", "Naksthravnam"],
  ])("displays Project above Location on %s details page", (slug, expectedTitle) => {
    mocks.slug = slug;
    const Page = Route.options.component;
    if (!Page) throw new Error("Route component missing");

    const { container } = render(<Page />);
    const terms = Array.from(container.querySelectorAll(".project-information dl dt")).map(
      (el) => el.textContent,
    );
    const values = Array.from(container.querySelectorAll(".project-information dl dd")).map(
      (el) => el.textContent,
    );

    expect(terms[0]).toBe("Project");
    expect(values[0]).toBe(expectedTitle);
    expect(terms[1]).toBe("Location");
  });
});
