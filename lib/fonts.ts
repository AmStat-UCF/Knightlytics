/**
 * FONTS — change the site's fonts here.
 * Any font from https://fonts.google.com works: import it by name from
 * "next/font/google" and swap it in below. Keep the `variable` names the
 * same so the rest of the site picks it up automatically.
 */
import { Archivo, Space_Mono } from "next/font/google";

// Headings + body text
export const bodyFont = Archivo({
  subsets: ["latin"],
  variable: "--font-body",
  axes: ["wdth"], // lets headings use a narrower width (font-stretch)
});

// Small "mission control" labels, times, countdown numbers.
// Space Mono isn't a variable font, so list the weights we use.
export const codeFont = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-code",
});
