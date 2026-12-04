import HtmlLang from "../../partner/HtmlLang";
import RetailerPage from "../../partner/RetailerPage";
import { absoluteUrl } from "../../partner/content";
import { partnerFontClass } from "../../partner/fonts";

export const metadata = {
  title: "Become a Tiberino partner - Trade access for retailers",
  description:
    "Tiberino 1888: complete Italian first courses, ready for your shelves. Apply for trade access to see the catalogue and partner prices.",
  alternates: {
    canonical: absoluteUrl("/en/become-partner"),
  },
};

export default function BecomePartner() {
  return (
    <>
      <HtmlLang lang="en" />
      <RetailerPage fontClass={partnerFontClass} />
    </>
  );
}
