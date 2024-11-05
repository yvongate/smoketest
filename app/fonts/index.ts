import { Roboto_Flex, Sora } from "next/font/google";

export const roboto = Roboto_Flex({
  subsets: ["latin"],
  weight: "400",
});

export const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "700"],
})