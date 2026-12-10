import type { Enquiry } from "@/lib/contact";
import { getRoleById, type CareerApplication } from "@/lib/careers";

export const NOTIFICATION_EMAIL = "manideep723@gmail.com";

export type FormDeliveryProvider = "formspree";

export interface FormDeliveryConfig {
  formspreeEndpoint?: string | undefined;
}

export interface FormDeliveryResult {
  delivered: boolean;
  provider: FormDeliveryProvider | null;
  error?: string;
}

function sanitizeFormspreeEndpoint(rawUrl: string | undefined): string | undefined {
  if (!rawUrl) return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === "https:" &&
      (parsed.hostname === "formspree.io" || parsed.hostname.endsWith(".formspree.io"))
    ) {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

function cleanEnvValue(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}

export function getFormDeliveryConfig(
  formType: "contact" | "careers",
  override?: FormDeliveryConfig,
): FormDeliveryConfig {
  const env = import.meta.env as Record<string, unknown>;

  const rawFormspree =
    override?.formspreeEndpoint ??
    cleanEnvValue(
      formType === "contact"
        ? env["VITE_FORMSPREE_CONTACT_ENDPOINT"]
        : env["VITE_FORMSPREE_CAREERS_ENDPOINT"],
    ) ??
    cleanEnvValue(env["VITE_FORMSPREE_ENDPOINT"]);

  return {
    formspreeEndpoint: sanitizeFormspreeEndpoint(rawFormspree),
  };
}

export function hasConfiguredFormBackend(
  formType: "contact" | "careers",
  override?: FormDeliveryConfig,
): boolean {
  const cfg = getFormDeliveryConfig(formType, override);
  return Boolean(cfg.formspreeEndpoint);
}

export async function deliverContactEnquiry(
  enquiry: Enquiry,
  override?: FormDeliveryConfig,
): Promise<FormDeliveryResult> {
  const cfg = getFormDeliveryConfig("contact", override);

  if (!cfg.formspreeEndpoint) {
    return { delivered: false, provider: null };
  }

  try {
    const response = await fetch(cfg.formspreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: enquiry.name,
        email: enquiry.email,
        phone: enquiry.phone,
        location: enquiry.location,
        projectType: enquiry.type,
        budget: enquiry.budget,
        message: enquiry.message,
        recipientEmail: NOTIFICATION_EMAIL,
        _replyto: enquiry.email,
        _subject: `SEA Contact Enquiry · ${enquiry.type} (${enquiry.name})`,
      }),
    });

    if (!response.ok) {
      return {
        delivered: false,
        provider: "formspree",
        error: `Formspree submission failed (${response.status}).`,
      };
    }

    return { delivered: true, provider: "formspree" };
  } catch (err) {
    return {
      delivered: false,
      provider: "formspree",
      error: err instanceof Error ? err.message : "Network error submitting enquiry.",
    };
  }
}

export async function deliverCareerApplication(
  application: CareerApplication,
  resumeFile: File | null,
  override?: FormDeliveryConfig,
): Promise<FormDeliveryResult> {
  const cfg = getFormDeliveryConfig("careers", override);

  if (!cfg.formspreeEndpoint) {
    return { delivered: false, provider: null };
  }

  const role = getRoleById(application.roleId);
  const roleTitle = role ? role.title : application.roleId;
  const portfolioLink = application.portfolioUrl?.trim() || "Not provided";

  try {
    const formData = new FormData();
    formData.append("fullName", application.fullName);
    formData.append("email", application.email);
    formData.append("phone", application.phone);
    formData.append("currentLocation", application.currentLocation);
    formData.append("roleTitle", roleTitle);
    formData.append("experience", application.experience);
    formData.append("portfolioUrl", portfolioLink);
    formData.append("resumeFileName", application.resumeFileName);
    formData.append("resumeFileSize", String(application.resumeFileSize));
    if (application.roleThought) formData.append("roleThought", application.roleThought);
    if (application.philosophyNote) formData.append("philosophyNote", application.philosophyNote);
    formData.append("recipientEmail", NOTIFICATION_EMAIL);
    formData.append("_replyto", application.email);
    formData.append("_subject", `SEA Career Application · ${roleTitle} — ${application.fullName}`);
    if (resumeFile) {
      formData.append("resume", resumeFile, resumeFile.name);
    }

    const response = await fetch(cfg.formspreeEndpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: formData,
    });

    if (!response.ok) {
      return {
        delivered: false,
        provider: "formspree",
        error: `Formspree submission failed (${response.status}).`,
      };
    }

    return { delivered: true, provider: "formspree" };
  } catch (err) {
    return {
      delivered: false,
      provider: "formspree",
      error: err instanceof Error ? err.message : "Network error submitting application.",
    };
  }
}
