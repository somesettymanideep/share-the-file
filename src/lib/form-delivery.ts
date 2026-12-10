import type { Enquiry } from "@/lib/contact";
import { getRoleById, type CareerApplication } from "@/lib/careers";

export const NOTIFICATION_EMAIL = "manideep723@gmail.com";
export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export type FormDeliveryProvider = "formspree" | "web3forms";

export interface FormDeliveryConfig {
  formspreeEndpoint?: string | undefined;
  web3formsAccessKey?: string | undefined;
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

  const web3formsAccessKey =
    override?.web3formsAccessKey ??
    cleanEnvValue(
      formType === "contact"
        ? env["VITE_WEB3FORMS_CONTACT_KEY"]
        : env["VITE_WEB3FORMS_CAREERS_KEY"],
    ) ??
    cleanEnvValue(env["VITE_WEB3FORMS_ACCESS_KEY"]);

  return {
    formspreeEndpoint: sanitizeFormspreeEndpoint(rawFormspree),
    web3formsAccessKey,
  };
}

export function hasConfiguredFormBackend(
  formType: "contact" | "careers",
  override?: FormDeliveryConfig,
): boolean {
  const cfg = getFormDeliveryConfig(formType, override);
  return Boolean(cfg.formspreeEndpoint || cfg.web3formsAccessKey);
}

export async function deliverContactEnquiry(
  enquiry: Enquiry,
  override?: FormDeliveryConfig,
): Promise<FormDeliveryResult> {
  const cfg = getFormDeliveryConfig("contact", override);

  if (cfg.formspreeEndpoint) {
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

  if (cfg.web3formsAccessKey) {
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: cfg.web3formsAccessKey,
          subject: `SEA Contact Enquiry · ${enquiry.type} (${enquiry.name})`,
          from_name: enquiry.name,
          email: enquiry.email,
          replyto: enquiry.email,
          to: NOTIFICATION_EMAIL,
          phone: enquiry.phone,
          location: enquiry.location,
          project_type: enquiry.type,
          budget: enquiry.budget,
          message: enquiry.message,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!response.ok || (payload && payload.success === false)) {
        return {
          delivered: false,
          provider: "web3forms",
          error: payload?.message ?? `Web3Forms submission failed (${response.status}).`,
        };
      }

      return { delivered: true, provider: "web3forms" };
    } catch (err) {
      return {
        delivered: false,
        provider: "web3forms",
        error: err instanceof Error ? err.message : "Network error submitting enquiry.",
      };
    }
  }

  return { delivered: false, provider: null };
}

export async function deliverCareerApplication(
  application: CareerApplication,
  resumeFile: File | null,
  override?: FormDeliveryConfig,
): Promise<FormDeliveryResult> {
  const cfg = getFormDeliveryConfig("careers", override);
  const role = getRoleById(application.roleId);
  const roleTitle = role ? role.title : application.roleId;

  if (cfg.formspreeEndpoint) {
    try {
      const formData = new FormData();
      formData.append("fullName", application.fullName);
      formData.append("email", application.email);
      formData.append("phone", application.phone);
      formData.append("currentLocation", application.currentLocation);
      formData.append("roleTitle", roleTitle);
      formData.append("experience", application.experience);
      formData.append("portfolioUrl", application.portfolioUrl);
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

  if (cfg.web3formsAccessKey) {
    try {
      const formData = new FormData();
      formData.append("access_key", cfg.web3formsAccessKey);
      formData.append("subject", `SEA Career Application · ${roleTitle} — ${application.fullName}`);
      formData.append("from_name", application.fullName);
      formData.append("email", application.email);
      formData.append("replyto", application.email);
      formData.append("to", NOTIFICATION_EMAIL);
      formData.append("phone", application.phone);
      formData.append("current_location", application.currentLocation);
      formData.append("role", roleTitle);
      formData.append("experience", application.experience);
      formData.append("portfolio_url", application.portfolioUrl);
      formData.append("resume_file_name", application.resumeFileName);
      if (application.roleThought) formData.append("role_thought", application.roleThought);
      if (application.philosophyNote) formData.append("philosophy_note", application.philosophyNote);
      if (resumeFile) {
        formData.append("attachment", resumeFile, resumeFile.name);
      }

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const payload = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!response.ok || (payload && payload.success === false)) {
        return {
          delivered: false,
          provider: "web3forms",
          error: payload?.message ?? `Web3Forms submission failed (${response.status}).`,
        };
      }

      return { delivered: true, provider: "web3forms" };
    } catch (err) {
      return {
        delivered: false,
        provider: "web3forms",
        error: err instanceof Error ? err.message : "Network error submitting application.",
      };
    }
  }

  return { delivered: false, provider: null };
}
