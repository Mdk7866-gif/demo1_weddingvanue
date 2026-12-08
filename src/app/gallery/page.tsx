import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Empty rooms and dressed Indian functions at Aamari Kothi.",
};

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        kicker="Gallery"
        title="The room first. The wedding second."
        lede="Half of these photographs are undressed, so you can judge the space before a decorator arrives. The rest are functions — haldi, mehendi, baraat, pheras, sangeet, reception."
      />
      <GalleryGrid />
    </>
  );
}
