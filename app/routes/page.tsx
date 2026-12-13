import type { Metadata } from "next";
import { FareNote, RouteList } from "@/components/RouteList";
import { ArticlePage } from "@/components/ui/ArticlePage";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "All Routes",
  description: `Distance, drive time, stops and starting fares for ${routes.length} popular routes by Force Urbania and luxury bus.`,
};

export default function RoutesPage() {
  return (
    <ArticlePage
      title="All Routes"
      intro="Open a route to read about the road, the stops, the best season and the fare for each vehicle. If yours is not listed, send it with the enquiry form and we will quote it."
    >
      <RouteList routes={routes} />
      <FareNote />
    </ArticlePage>
  );
}
