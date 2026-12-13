import type { Metadata } from "next";
import { ArticlePage, ArticleSections } from "@/components/ui/ArticlePage";

export const metadata: Metadata = { title: "Terms & Conditions" };

const sections = [
  {
    heading: "Enquiries and bookings",
    body: "Sending an enquiry does not create a booking. A booking is confirmed only once we have agreed the vehicle, dates, route and price with you in writing.",
  },
  {
    heading: "Fares",
    body: "Fares and availability shown on this website are samples for demonstration. Your quotation will set out the included kilometres, tolls, parking, state taxes and driver allowance.",
  },
  {
    heading: "Vehicles and photographs",
    body: "Photographs are representative and may show comparable vehicles. Seating plans are indicative. We confirm the exact vehicle and layout before you book.",
  },
  {
    heading: "Travelling with us",
    body: "Passenger numbers may not exceed the seating capacity of the vehicle. Seat belts should be worn wherever fitted, and the chauffeur may pause a journey if conditions are unsafe.",
  },
  {
    heading: "Changes and cancellations",
    body: "Tell us as early as you can if your plans change. The cancellation terms that apply to your journey will be stated in your quotation.",
  },
];

export default function TermsPage() {
  return (
    <ArticlePage
      title="Terms & Conditions"
      intro="Starter text for this demonstration. Have it reviewed by a legal adviser before launch."
    >
      <ArticleSections sections={sections} />
    </ArticlePage>
  );
}
