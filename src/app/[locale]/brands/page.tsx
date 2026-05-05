import BrandsSection from "@/components/BrandsSection";
import { getTranslations } from "next-intl/server";

export async function generateMetadata() {
  const t = await getTranslations("brands");
  return {
    title: `${t("title")} | Open Adventures`,
    description: "Автомашины дэлхийд алдартай брендүүд - Forbes Camper, King Shocks, Method, Venom Power Tires",
  };
}

export default function BrandsPage() {
  return (
    <div className="pt-16">
      <BrandsSection />
    </div>
  );
}
