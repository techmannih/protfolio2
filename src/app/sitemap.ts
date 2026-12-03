export const dynamic = "force-static";
import { SITE_URL } from "@/lib/site";
import { experiences, products } from "@/data/portfolio";
export default function sitemap() {
  return [
    "",
    "projects/",
    "resume/",
    "archive/",
    ...experiences.map((e) => "work/" + e.slug + "/"),
    ...products.map((p) => "projects/" + p.slug + "/"),
  ].map((path) => ({ url: SITE_URL + "/" + path }));
}
