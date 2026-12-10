import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SeaContact from "@/components/SeaContact";
import SeaCareers from "@/components/SeaCareers";
import {
  NOTIFICATION_EMAIL,
  deliverCareerApplication,
  deliverContactEnquiry,
  getFormDeliveryConfig,
  hasConfiguredFormBackend,
} from "@/lib/form-delivery";

const adminMocks = vi.hoisted(() => ({
  submitContactEnquiry: vi.fn(),
  submitCareerApplication: vi.fn(),
}));

vi.mock("@/lib/admin", () => ({
  submitContactEnquiry: (...args: unknown[]) => adminMocks.submitContactEnquiry(...args),
  submitCareerApplication: (...args: unknown[]) => adminMocks.submitCareerApplication(...args),
}));

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, ...props }: { children: ReactNode; to?: string }) => (
    <a href={to ?? "#"} {...props}>{children}</a>
  ),
  useLocation: (opts?: { select?: (loc: { pathname: string }) => unknown }) => {
    const loc = { pathname: "/contact" };
    return opts?.select ? opts.select(loc) : loc.pathname;
  },
}));

vi.mock("gsap", () => ({
  gsap: {
    registerPlugin: vi.fn(),
    matchMedia: () => ({ add: vi.fn(), revert: vi.fn() }),
    from: vi.fn(),
    fromTo: vi.fn(),
  },
}));
vi.mock("gsap/ScrollTrigger", () => ({ ScrollTrigger: { refresh: vi.fn() } }));

const sampleEnquiry = {
  name: "Kiran Rao",
  email: "kiran@example.com",
  phone: "+91 98765 43210",
  location: "Hyderabad",
  type: "Residence" as const,
  budget: "₹1–5 crore" as const,
  message: "Looking to design a passive-cooled residence on a corner plot.",
};

const sampleCareerApplication = {
  fullName: "Ananya Sharma",
  email: "ananya@example.com",
  phone: "+91 98765 43210",
  currentLocation: "Hyderabad",
  roleId: "senior-architect-lead",
  experience: "Senior (5–8 Years)",
  portfolioUrl: "",
  resumeFileName: "Ananya_CV.pdf",
  resumeFileSize: 1024,
  roleThought: "Timber louvers and deep verandas.",
  philosophyNote: "Context over ornament.",
};

beforeEach(() => {
  vi.restoreAllMocks();
  adminMocks.submitContactEnquiry.mockReset();
  adminMocks.submitCareerApplication.mockReset();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Form delivery via Lovable Cloud & optional Formspree (no FormSubmit)", () => {
  it("pins manideep723@gmail.com as the optional email notification recipient", () => {
    expect(NOTIFICATION_EMAIL).toBe("manideep723@gmail.com");
  });

  it("rejects non-Formspree endpoints and returns false when unconfigured", () => {
    const cfg = getFormDeliveryConfig("contact", {
      formspreeEndpoint: "https://evil.example.com/hook",
    });
    expect(cfg.formspreeEndpoint).toBeUndefined();
    expect(hasConfiguredFormBackend("contact", {})).toBe(false);
    expect(
      hasConfiguredFormBackend("contact", { formspreeEndpoint: "http://formspree.io/f/abc" }),
    ).toBe(false);
    expect(
      hasConfiguredFormBackend("contact", { formspreeEndpoint: "https://formspree.io/f/mxyz1234" }),
    ).toBe(true);
  });

  it("returns delivered: false without hitting FormSubmit when Formspree is not configured", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const result = await deliverContactEnquiry(sampleEnquiry, {});
    expect(result).toEqual({ delivered: false, provider: null });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("delivers contact enquiries via Formspree when configured", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", fetchMock);

    const result = await deliverContactEnquiry(sampleEnquiry, {
      formspreeEndpoint: "https://formspree.io/f/contact123",
    });

    expect(result).toEqual({ delivered: true, provider: "formspree" });
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe("https://formspree.io/f/contact123");
    expect(init.method).toBe("POST");
    const parsedBody = JSON.parse(init.body as string);
    expect(parsedBody).toMatchObject({
      name: "Kiran Rao",
      recipientEmail: "manideep723@gmail.com",
    });
  });

  it("submits career applications with resume upload via Formspree FormData", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", fetchMock);
    const resumeFile = new File(["pdf-bytes"], "Ananya_CV.pdf", { type: "application/pdf" });

    const result = await deliverCareerApplication(sampleCareerApplication, resumeFile, {
      formspreeEndpoint: "https://formspree.io/f/careers123",
    });

    expect(result).toEqual({ delivered: true, provider: "formspree" });
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe("https://formspree.io/f/careers123");
    expect(init.body).toBeInstanceOf(FormData);
    const sentForm = init.body as FormData;
    expect(sentForm.get("portfolioUrl")).toBe("Not provided");
    expect(sentForm.get("resume")).toBeInstanceOf(File);
  });

  it("displays 'Message received by admin' after Lovable Cloud saves the Contact enquiry", async () => {
    adminMocks.submitContactEnquiry.mockResolvedValue({ saved: true });

    render(<SeaContact />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: "Kiran Rao" } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: "kiran@example.com" } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: "+91 98765 43210" } });
    fireEvent.change(screen.getByLabelText(/Project Location/i), { target: { value: "Hyderabad" } });
    fireEvent.change(screen.getByLabelText(/Project Type/i), { target: { value: "Residence" } });
    fireEvent.change(screen.getByLabelText(/Message \/ Project Details/i), {
      target: { value: "Planning a contemporary passive-cooled villa in Hyderabad." },
    });

    fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

    expect(await screen.findByText(/Message received by admin/i)).toBeInTheDocument();
    expect(adminMocks.submitContactEnquiry).toHaveBeenCalledTimes(1);
  });

  it("shows error & fallback email draft instead of false confirmation when Lovable Cloud save fails", async () => {
    adminMocks.submitContactEnquiry.mockResolvedValue({
      saved: false,
      error: "Could not find the table 'public.contact_enquiries' in the schema cache",
    });

    render(<SeaContact />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: "Kiran Rao" } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: "kiran@example.com" } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: "+91 98765 43210" } });
    fireEvent.change(screen.getByLabelText(/Project Location/i), { target: { value: "Hyderabad" } });
    fireEvent.change(screen.getByLabelText(/Project Type/i), { target: { value: "Residence" } });
    fireEvent.change(screen.getByLabelText(/Message \/ Project Details/i), {
      target: { value: "Planning a contemporary passive-cooled villa in Hyderabad." },
    });

    fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

    expect(
      await screen.findByText(/Could not find the table 'public\.contact_enquiries'/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Message received by admin/i)).toBeNull();
    expect(screen.getByRole("link", { name: /Open email draft/i })).toBeInTheDocument();
  });

  it("submits Careers form without Portfolio URL to Lovable Cloud and displays 'Message sent successfully'", async () => {
    adminMocks.submitCareerApplication.mockResolvedValue({ saved: true });

    render(<SeaCareers />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: "Ananya Sharma" } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: "ananya@example.com" } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: "+91 98765 43210" } });
    fireEvent.change(screen.getByLabelText(/Current Location \/ City/i), { target: { value: "Hyderabad" } });

    fireEvent.click(screen.getByRole("button", { name: /Next: Position & Experience/i }));

    const resumeInput = screen.getByLabelText(/Resume \(PDF or Word, Max 5 MB\)/i);
    const validPdf = new File(["%PDF-1.4"], "Ananya_Sharma_CV.pdf", { type: "application/pdf" });
    fireEvent.change(resumeInput, { target: { files: [validPdf] } });

    fireEvent.click(screen.getByRole("button", { name: /Submit Application/i }));

    expect(await screen.findByText(/Message sent successfully/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(adminMocks.submitCareerApplication).toHaveBeenCalledTimes(1);
    });
  });
});
