import { partnerFontClass } from "../partner/fonts";
import PartnerPage from "../partner/PartnerPage";
import { absoluteUrl, partnerContent } from "../partner/content";

const content = partnerContent.it;

export const metadata = {
  title: content.meta.title,
  description: content.meta.description,
  alternates: {
    canonical: absoluteUrl(content.path),
    languages: {
      "it-IT": absoluteUrl(content.path),
      "en": absoluteUrl(content.alternate.href),
      "x-default": absoluteUrl(partnerContent.it.path),
    },
  },
};

export default function DiventaPartner() {
  return <PartnerPage content={content} fontClass={partnerFontClass} />;
}
