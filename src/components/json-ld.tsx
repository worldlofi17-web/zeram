import { serializeJsonLd } from "@/lib/security";

interface JsonLdProps {
  data: Record<string, unknown>;
  nonce?: string | null;
}

export function JsonLd({ data, nonce }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      nonce={nonce ?? undefined}
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
