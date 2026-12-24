import type messages from "../../messages/en.json";
import type { Locale as AppLocale } from "./config";
declare module "next-intl" {
  interface AppConfig {
    Locale: AppLocale;
    Messages: typeof messages;
  }
}
