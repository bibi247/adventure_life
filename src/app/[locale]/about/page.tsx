import AboutSection from "@/components/AboutSection";
import { getTranslations } from "next-intl/server";

export async function generateMetadata() {
  const t = await getTranslations("about");
  return {
    title: `${t("title")} | Open Adventures`,
    description: "Open Adventures - Автомашины дагалдах хэрэгслийн албан ёсны дистрибьютор",
  };
}

export default function AboutPage() {
  return (
    <div className="pt-16">
      <AboutSection />
    </div>
  );
}
