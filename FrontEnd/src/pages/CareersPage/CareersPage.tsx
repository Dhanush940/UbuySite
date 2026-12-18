import { Briefcase, MapPin, Rocket } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const OPEN_ROLES = [
  {
    title: "Senior Frontend Engineer (React / TypeScript)",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Backend Node.js Engineer",
    department: "Platform",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Product Designer (Design Systems)",
    department: "Design",
    location: "Hybrid",
    type: "Full-time",
  },
  {
    title: "Seller Success Specialist",
    department: "Operations",
    location: "Remote",
    type: "Full-time",
  },
];

export function CareersPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Rocket className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Careers at UBuy
        </h1>
        <p className="mx-auto max-w-xl text-muted-foreground">
          Help us build the next generation of multi-vendor commerce. We value
          ownership, clean engineering, and customer obsession.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Open Positions</h2>
        <div className="grid gap-4">
          {OPEN_ROLES.map((role) => (
            <Card key={role.title}>
              <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{role.title}</CardTitle>
                  <CardDescription className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" />
                      {role.department}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {role.location}
                    </span>
                  </CardDescription>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">{role.type}</Badge>
                  <Button
                    size="sm"
                    onClick={() =>
                      toast.info(
                        `Applications for "${role.title}" can be sent to careers@ubuy.example`
                      )
                    }
                  >
                    Apply
                  </Button>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      <Card className="p-6 text-center">
        <CardContent className="p-0 text-sm text-muted-foreground">
          Don&apos;t see a role that fits? Reach out anytime at{" "}
          <span className="font-medium text-foreground">
            careers@ubuy.example
          </span>
          .
        </CardContent>
      </Card>
    </div>
  );
}
