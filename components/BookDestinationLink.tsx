"use client";

import Link from "next/link";
import { useEnquiry } from "./Providers";

/** Returns to the homepage enquiry form with the destination filled in. */
export function BookDestinationLink({ destination }: { destination: string }) {
  const { updateDraft } = useEnquiry();

  return (
    <Link
      href="/#enquiry-form"
      onClick={() => updateDraft({ destination, interest: `Journey to ${destination}` })}
      aria-label={`Book Your Ride to ${destination}`}
      className="btn btn-navy"
    >
      Book Your Ride
    </Link>
  );
}
