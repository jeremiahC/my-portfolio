export type ContactInput = {
  name: string;
  email: string;
  need: string;
  budget: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Shared by the form and the API route. Messages say how to fix the problem. */
export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (!input.name.trim()) errors.name = "Add your name so I know who to reply to.";
  if (!input.email.trim()) errors.email = "Add your email so I can reply.";
  else if (!EMAIL.test(input.email.trim()))
    errors.email = "Check your email address, for example name@company.com.";
  if (input.message.trim().length < 10)
    errors.message = "Add a sentence or two about your project (10 characters or more).";
  if (input.message.length > 5000) errors.message = "Keep it under 5,000 characters.";
  return errors;
}
