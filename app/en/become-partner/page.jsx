import { partnerFontClass } from "../../partner/fonts";
import PartnerPage from "../../partner/PartnerPage";
import { absoluteUrl, partnerContent } from "../../partner/content";

const content = partnerContent.en;

export const metadata = {
  title: content.meta.title,
  description: content.meta.description,
  alternates: {
    canonical: absoluteUrl(content.path),
    languages: {
      "en": absoluteUrl(content.path),
      "it-IT": absoluteUrl(content.alternate.href),
      "x-default": absoluteUrl(partnerContent.it.path),
    },
  },
};

export default function BecomePartner() {
  return <PartnerPage content={content} fontClass={partnerFontClass} />;
}
