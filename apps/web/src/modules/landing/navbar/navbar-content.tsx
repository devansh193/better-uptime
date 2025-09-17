import type { Route } from "next";
import Link from "next/link";

const items = [
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Features",
    href: "/features",
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const NavbarContent = () => {
  return (
    <div className="flex items-center justify-between gap-x-6">
      {items.map((item, index) => (
        <div key={index}>
          <Link href={item.href as Route}>
            <h1 className="text-sm text-[#919191] font-medium hover:text-white">
              {item.label}
            </h1>
          </Link>
        </div>
      ))}
    </div>
  );
};
