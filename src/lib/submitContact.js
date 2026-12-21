// STUB: this does not send anything yet.
// TODO: connect the real backend here (form service, API route or email
// handler). Keep the contract: resolve to { ok: true } on success, and
// resolve to { ok: false } or throw on failure; the form handles both.
//
// payload: { name, email, projectType, budget, details }
export async function submitContact(payload) {
  await new Promise((resolve) => setTimeout(resolve, 900))
  if (import.meta.env.DEV) console.info('[submitContact stub]', payload)
  return { ok: true }
}
