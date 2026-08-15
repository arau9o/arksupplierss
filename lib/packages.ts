export type RobuxPackage = {
  id: string;
  robux: number;
  price: number;       // in cents
  officialPrice: number; // in cents (Roblox's official price)
  label: string;
  popular?: boolean;
};

export const PACKAGES: RobuxPackage[] = [
  {
    id: "pkg_400",
    robux: 400,
    price: 399,
    officialPrice: 499,
    label: "Starter",
  },
  {
    id: "pkg_800",
    robux: 800,
    price: 749,
    officialPrice: 999,
    label: "Basic",
  },
  {
    id: "pkg_1700",
    robux: 1700,
    price: 1599,
    officialPrice: 1999,
    label: "Standard",
    popular: true,
  },
  {
    id: "pkg_4500",
    robux: 4500,
    price: 3999,
    officialPrice: 4999,
    label: "Premium",
  },
  {
    id: "pkg_10000",
    robux: 10000,
    price: 8499,
    officialPrice: 9999,
    label: "Ultimate",
  },
];

export function getPackageById(id: string): RobuxPackage | undefined {
  return PACKAGES.find((p) => p.id === id);
}

export function savingsPercent(pkg: RobuxPackage): number {
  return Math.round(((pkg.officialPrice - pkg.price) / pkg.officialPrice) * 100);
}
