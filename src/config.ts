// The BFF that serves the contact form and the project cards.
// Set VITE_API_URL to an empty string to turn both calls off (e.g. for previews);
// the site then shows its bundled project list and a disabled form.
export const API_URL: string = import.meta.env.VITE_API_URL ?? 'https://api.austinluing.com';
