/** Turns Supabase Auth error codes into something a visitor can act on. */
export function signInErrorMessage({ code }: { code?: string }) {
  switch (code) {
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Too many sign-in emails were requested. Wait a while, then try again.";
    case "email_address_not_authorized":
      return "This site cannot send email to that address yet.";
    case "email_address_invalid":
    case "validation_failed":
      return "That email address was not accepted. Check the spelling.";
    case "otp_expired":
      return "That sign-in link has expired or was already used. Request a new one.";
    default:
      return "Sign-in did not work. Try again in a moment.";
  }
}
