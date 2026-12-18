// Sends the booking inquiry.
//
// 1. Set VITE_FORM_ENDPOINT in a .env file (e.g. a Formspree / Getform / your own API URL)
//    and the form data is POSTed there as JSON.
// 2. Without it the request is only simulated, so the site works as a demo.
export async function submitInquiry(data) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;

  if (!endpoint) {
    await new Promise((r) => setTimeout(r, 900));
    return { ok: true, simulated: true };
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Request failed');
  return { ok: true };
}
