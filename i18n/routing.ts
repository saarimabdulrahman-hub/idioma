import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "de", "es", "fr", "it", "pt", "ru", "ja", "ko", "zh", "ar", "hi"],
  defaultLocale: "en",
});
