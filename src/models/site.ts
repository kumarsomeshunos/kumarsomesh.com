import popupDetails from "../../data/site/popup.json";
import popupImage from "../../data/site/popup.webp";
import contactPage from "../../data/pages/contact.json";
import footerLinks from "../../data/site/footer-links.json";
import navigation from "../../data/site/menu.json";
import notification from "../../data/site/banner.json";
import quotes from "../../data/site/quotes.json";
import sections from "../../data/pages/sections.json";
import shareImage from "../../data/site/share.png";
import siteDetails from "../../data/site/general.json";
import socialLinks from "../../data/site/social-links.json";
import { checkList } from "./checks";
import type { SectionInfo } from "./types";

export const site = {
  ...siteDetails,
  shareImage: {
    url: shareImage.src,
    width: shareImage.width,
    height: shareImage.height,
    alt: siteDetails.shareImageAlt,
  },
  notification,
  popup: { ...popupDetails, image: popupImage },
  navigation: checkList("site/menu.json", navigation, ["label", "href"]),
  footerLinks: checkList("site/footer-links.json", footerLinks, ["label", "href"]),
  socialLinks: checkList("site/social-links.json", socialLinks, ["label", "href"]),
  quotes: checkList("site/quotes.json", quotes, ["text", "author"]),
};

export type Site = typeof site;

export const contact = { ...contactPage, path: "/contact" };

export function getSection(name: keyof typeof sections): SectionInfo {
  return { ...sections[name], path: `/${name}` };
}
