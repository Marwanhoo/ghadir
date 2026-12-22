import { notFound } from "next/navigation";

// This route only exists to produce the 404 page, so there is nothing to validate for instant navigation.
export const instant = false;

/** Any URL under a locale that no other route claims falls through to the localized 404 page. */
export default function CatchAll() {
  notFound();
}
