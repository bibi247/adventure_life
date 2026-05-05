import ContactSection from "@/components/ContactSection";
import { getTranslations } from "next-intl/server";

export async function generateMetadata() {
  const t = await getTranslations("contact");
  return {
    title: `${t("title")} | Open Adventures`,
    description: "Open Adventures - Холбоо барих мэдээлэл",
  };
}

export default function ContactPage() {
  return (
    <div className="pt-16">
      <ContactSection />
    </div>
  );
}
