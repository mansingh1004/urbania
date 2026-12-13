import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { routes } from "@/lib/routes";
import { FareNote, RouteList } from "./RouteList";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const popular = routes.filter((route) => route.popular);

export function RoutesSection() {
  return (
    <section id="routes" className="section-y">
      <div className="shell">
        <SectionHeading
          title="Popular Routes"
          description="Distance, drive time and a starting fare. Open a route for the stops, the best season and fares for every vehicle."
          action={
            <Link href="/routes" className="btn btn-navy self-start lg:self-auto">
              View All {routes.length} Routes
              <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
            </Link>
          }
        />
        <Reveal>
          <RouteList routes={popular} />
          <FareNote />
        </Reveal>
      </div>
    </section>
  );
}
