import { WEB3FORMS_KEY } from "./site";

export const FORM_OK = "Thank you! We will be in touch shortly.";
export const FORM_FAILED = "Something went wrong. Please email contact@velozityglobal.com";

/** Posts to the same Web3Forms inbox the current site uses. Throws unless accepted. */
export async function sendToInbox(body: Record<string, unknown>) {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...body }),
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed");
}
