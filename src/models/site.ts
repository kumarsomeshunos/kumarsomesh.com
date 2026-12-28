import popupDetails from "../../data/popup.json";
import popupImage from "../../data/popup.webp";
import contactPage from "../../data/contact.json";
import footerLinks from "../../data/footer-links.json";
import navigation from "../../data/navigation.json";
import notification from "../../data/notification.json";
import quotes from "../../data/quotes.json";
import sections from "../../data/sections.json";
import shareImage from "../../data/share.png";
import siteDetails from "../../data/site.json";
import socialLinks from "../../data/social-links.json";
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
  navigation: checkList("navigation.json", navigation, ["label", "href"]),
  footerLinks: checkList("footer-links.json", footerLinks, ["label", "href"]),
  socialLinks: checkList("social-links.json", socialLinks, ["label", "href"]),
  quotes: checkList("quotes.json", quotes, ["text", "author"]),
};

export type Site = typeof site;

export const contact = { ...contactPage, path: "/contact" };

export function getSection(name: keyof typeof sections): SectionInfo {
  return { ...sections[name], path: `/${name}` };
}
