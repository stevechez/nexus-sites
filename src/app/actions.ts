"use server";

export type ProjectInquiryState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Handles the "Start a Project" form. No email/CRM integration is wired up
 * yet — docs/TECHNICAL_ARCHITECTURE.md defers that until after the core
 * conversion experience is polished. This validates the submission and
 * logs it server-side so nothing is silently dropped in the meantime; a
 * real delivery step (Resend, CRM, etc.) can replace the log call directly.
 */
export async function submitProjectInquiry(
  _prevState: ProjectInquiryState,
  formData: FormData,
): Promise<ProjectInquiryState> {
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!EMAIL_PATTERN.test(email)) {
    return { status: "error", message: "Enter a valid email address." };
  }

  if (message.length < 10) {
    return {
      status: "error",
      message: "Add a bit more detail so we know where to start.",
    };
  }

  console.log("New project inquiry:", { email, message });

  return {
    status: "success",
    message: "Thanks — your message is in. We'll follow up soon.",
  };
}
