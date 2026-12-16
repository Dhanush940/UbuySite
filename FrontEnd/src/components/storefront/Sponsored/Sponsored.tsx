import { Card } from "@/components/ui/card";

const SPONSORS = [
  {
    name: "Sony",
    logo: "https://logos-world.net/wp-content/uploads/2020/04/Sony-Logo.png",
  },
  {
    name: "Dell",
    logo: "https://logos-world.net/wp-content/uploads/2020/08/Dell-Logo-1989-2016.png",
  },
  {
    name: "LG",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/LG_logo_%282015%29.svg/2560px-LG_logo_%282015%29.svg.png",
  },
  {
    name: "Apple",
    logo: "https://www.vectorlogo.zone/logos/apple/apple-ar21.png",
  },
  {
    name: "Microsoft",
    logo: "https://www.vectorlogo.zone/logos/microsoft/microsoft-ar21.png",
  },
];

export function Sponsored() {
  return (
    <section className="mx-auto hidden max-w-7xl px-4 py-10 sm:block sm:px-6 lg:px-8">
      <Card className="flex flex-wrap items-center justify-around gap-8 px-8 py-6">
        {SPONSORS.map((brand) => (
          <img
            key={brand.name}
            src={brand.logo}
            alt={brand.name}
            className="h-10 w-28 object-contain opacity-80 grayscale transition-all hover:opacity-100 hover:grayscale-0"
          />
        ))}
      </Card>
    </section>
  );
}
