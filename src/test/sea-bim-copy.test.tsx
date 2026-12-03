import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import SeaBimCopy from "@/components/SeaBimCopy";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, ...props }: { children: React.ReactNode; to: string }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
  useLocation: ({ select }: { select: (location: { pathname: string }) => unknown }) =>
    select({ pathname: "/projects/bim-copy" }),
}));

afterEach(cleanup);

describe("Projects BIM Copy page", () => {
  it("renders all layout sections from the design while preserving SeaProjectShell header and footer", () => {
    const { container } = render(<SeaBimCopy />);

    expect(container.querySelector(".sea-header")).toBeInTheDocument();
    expect(container.querySelector(".sea-footer")).toBeInTheDocument();

    expect(screen.getByRole("heading", { level: 1, name: /BUILDING\s*THE FUTURE\.\s*DIGITALLY\./i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /BEYOND DRAWINGS\.\s*INTO INTELLIGENCE\./i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /BIM Services/i })).toBeInTheDocument();
    expect(screen.queryByText(/EVERY DISCIPLINE/i)).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /BIM\s*DIMENSIONS/i })).toBeInTheDocument();
    expect(screen.queryByText(/FROM 3D MODELS/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Unlock greater value with advanced BIM dimensions\./i)).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Learn More/i })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /SOFTWARE\s*EXPERTISE/i })).toBeInTheDocument();
    expect(screen.queryByText(/POWERED BY/i)).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /PRECISION IN EVERY MODEL\.\s*CONFIDENCE IN EVERY PROJECT\./i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /LET'S BUILD DIGITALLY\./i })).toBeInTheDocument();

    expect(screen.getByText("Architectural BIM Modeling")).toBeInTheDocument();
    expect(screen.getByText("Structural BIM Modeling")).toBeInTheDocument();
    expect(screen.getByText("MEP BIM Modeling")).toBeInTheDocument();
    expect(screen.getByText("BIM Coordination & Clash Detection")).toBeInTheDocument();
    expect(screen.getByText("Quantity Take-Off (5D BIM)")).toBeInTheDocument();
    expect(screen.getByText("Scan to BIM")).toBeInTheDocument();
    expect(screen.getByText("Construction Documentation")).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "Previous BIM service" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next BIM service" })).toBeInTheDocument();
    expect(container.querySelectorAll(".sea-bim2-service-thumb img")).toHaveLength(7);

    for (const dim of ["3D", "4D", "5D", "6D"]) {
      expect(screen.getByText(dim)).toBeInTheDocument();
    }

    for (const tool of ["Autodesk Revit", "AutoCAD", "Autodesk Navisworks", "Dynamo", "Twinmotion"]) {
      expect(screen.getByText(tool)).toBeInTheDocument();
      expect(screen.getByAltText(`${tool} logo`)).toBeInTheDocument();
    }

    expect(screen.getByRole("link", { name: /Discuss Your BIM Services/i })).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: /Contact Our Team/i })).toHaveAttribute("href", "/contact");
  });
});
