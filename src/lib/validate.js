const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

// Returns { fieldName: 'message' } for every invalid field (empty object = valid).
export function validateInquiry(v) {
  const e = {};
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  const digits = v.phone.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15 || !/^[+()\d\s-]+$/.test(v.phone.trim()))
    e.phone = 'Please enter a valid phone / WhatsApp number.';
  if (!v.eventDate) e.eventDate = 'Please choose your ceremony date.';
  else if (v.eventDate < todayISO()) e.eventDate = 'The date cannot be in the past.';
  if (v.eventLocation.trim().length < 2) e.eventLocation = 'Please tell us the city & venue.';
  if (!v.service) e.service = 'Please choose a service.';
  if (v.guests !== '' && (Number(v.guests) < 0 || Number(v.guests) > 500))
    e.guests = 'Please enter a number between 0 and 500.';
  return e;
}
