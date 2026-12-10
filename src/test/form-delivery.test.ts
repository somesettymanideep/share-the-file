import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  NOTIFICATION_EMAIL,
  WEB3FORMS_ENDPOINT,
  deliverCareerApplication,
  deliverContactEnquiry,
  getFormDeliveryConfig,
  hasConfiguredFormBackend,
} from "@/lib/form-delivery";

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
  portfolioUrl: "https://ananya.studio/portfolio",
  resumeFileName: "Ananya_CV.pdf",
  resumeFileSize: 1024,
  roleThought: "Timber louvers and deep verandas.",
  philosophyNote: "Context over ornament.",
};

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Form delivery via Formspree & Web3Forms", () => {
  it("pins manideep723@gmail.com as the notification email", () => {
    expect(NOTIFICATION_EMAIL).toBe("manideep723@gmail.com");
  });

  it("rejects non-Formspree endpoints during config sanitization", () => {
    const cfg = getFormDeliveryConfig("contact", {
      formspreeEndpoint: "https://evil.example.com/hook",
    });
    expect(cfg.formspreeEndpoint).toBeUndefined();
    expect(hasConfiguredFormBackend("contact", { formspreeEndpoint: "http://formspree.io/f/abc" })).toBe(false);
    expect(
      hasConfiguredFormBackend("contact", { formspreeEndpoint: "https://formspree.io/f/mxyz1234" }),
    ).toBe(true);
  });

  it("delivers contact enquiries via Formspree when configured", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", fetchMock);

    const result = await deliverContactEnquiry(sampleEnquiry, {
      formspreeEndpoint: "https://formspree.io/f/contact123",
    });

    expect(result).toEqual({ delivered: true, provider: "formspree" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe("https://formspree.io/f/contact123");
    expect(init.method).toBe("POST");
    const parsedBody = JSON.parse(init.body as string);
    expect(parsedBody).toMatchObject({
      name: "Kiran Rao",
      email: "kiran@example.com",
      recipientEmail: "manideep723@gmail.com",
      _replyto: "kiran@example.com",
    });
  });

  it("delivers contact enquiries via Web3Forms when access key is configured", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const result = await deliverContactEnquiry(sampleEnquiry, {
      web3formsAccessKey: "test-web3forms-key",
    });

    expect(result).toEqual({ delivered: true, provider: "web3forms" });
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe(WEB3FORMS_ENDPOINT);
    const parsedBody = JSON.parse(init.body as string);
    expect(parsedBody).toMatchObject({
      access_key: "test-web3forms-key",
      to: "manideep723@gmail.com",
      email: "kiran@example.com",
    });
  });

  it("submits career applications with attached resume via Formspree FormData", async () => {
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
    expect(sentForm.get("recipientEmail")).toBe("manideep723@gmail.com");
    expect(sentForm.get("resume")).toBeInstanceOf(File);
  });

  it("submits career applications with attached resume via Web3Forms FormData", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true }),
    });
    vi.stubGlobal("fetch", fetchMock);
    const resumeFile = new File(["pdf-bytes"], "Ananya_CV.pdf", { type: "application/pdf" });

    const result = await deliverCareerApplication(sampleCareerApplication, resumeFile, {
      web3formsAccessKey: "test-careers-w3f-key",
    });

    expect(result).toEqual({ delivered: true, provider: "web3forms" });
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe(WEB3FORMS_ENDPOINT);
    const sentForm = init.body as FormData;
    expect(sentForm.get("access_key")).toBe("test-careers-w3f-key");
    expect(sentForm.get("to")).toBe("manideep723@gmail.com");
    expect(sentForm.get("attachment")).toBeInstanceOf(File);
  });

  it("returns delivered: false with error on provider rejection", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({ success: false, message: "Invalid access key" }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const result = await deliverContactEnquiry(sampleEnquiry, {
      web3formsAccessKey: "bad-key",
    });

    expect(result).toEqual({
      delivered: false,
      provider: "web3forms",
      error: "Invalid access key",
    });
  });

  it("returns delivered: false when neither Formspree nor Web3Forms is configured", async () => {
    const result = await deliverContactEnquiry(sampleEnquiry, {});
    expect(result).toEqual({ delivered: false, provider: null });
  });
});
