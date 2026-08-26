import Link from "next/link";
import { ChevronRight } from "lucide-react";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export interface Crumb {
  label: string;
  href?: string; // el último elemento normalmente no lleva href (página actual)
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
    })),
  };

  return (
    <nav aria-label="Migas de pan" className="mb-4 text-sm text-carbon-500">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-carbon-300" />}
            {item.href ? (
              <Link href={item.href} className="font-medium transition hover:text-brand-700">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-carbon-700">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
