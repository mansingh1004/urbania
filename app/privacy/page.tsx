import type { Metadata } from "next";
import { ArticlePage, ArticleSections } from "@/components/ui/ArticlePage";

export const metadata: Metadata = { title: "Privacy Policy" };

const sections = [
  {
    heading: "What this website collects",
    body: "This version of the website is a frontend demonstration. Details typed into the enquiry form stay in your browser and disappear when you close or reload the page. They are not stored or sent to us.",
  },
  {
    heading: "When you contact us directly",
    body: "If you call, email or message us on WhatsApp, we receive whatever you choose to share, such as your name, number and travel plans. We use it only to answer you and arrange your journey.",
  },
  {
    heading: "Cookies and tracking",
    body: "This website does not set advertising or analytics cookies.",
  },
  {
    heading: "Links to other services",
    body: "Our WhatsApp and social media links open services run by other companies. Their own privacy policies apply once you leave this website.",
  },
];

export default function PrivacyPage() {
  return (
    <ArticlePage
      title="Privacy Policy"
      intro="Starter text for this demonstration. Have it reviewed by a legal adviser before launch."
    >
      <ArticleSections sections={sections} />
    </ArticlePage>
  );
}
