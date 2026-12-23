import { MetadataRoute } from "next";
import { isShopEnabled } from "@/lib/feature-flags";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://artbyt.se";

  const disallow = ["/admin/", "/api/"];
  if (!isShopEnabled()) {
    disallow.push("/shop");
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
