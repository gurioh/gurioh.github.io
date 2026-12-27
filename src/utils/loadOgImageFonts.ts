import { fontData, experimental_getFontFileURL } from "astro:assets";
import type { SatoriOptions } from "satori";
import { getFontPathByWeight } from "@/utils/getFontPathByWeight";

type OgImageFont = SatoriOptions["fonts"][number];

/**
 * Satori에 넘기는 글꼴 목록. 앞의 글꼴에 없는 글자(한글 등)는 뒤의 글꼴로 대체된다.
 * Pretendard는 한글 글리프를 담은 정적 OTF라 OG 이미지의 한글이 □로 깨지지 않는다.
 */
const FONT_SOURCES = [
  {
    name: "Google Sans Code",
    cssVariable: "--font-google-sans-code",
    format: "truetype",
  },
  {
    name: "Pretendard",
    cssVariable: "--font-pretendard-og",
    format: "opentype",
  },
] as const;

const FONT_WEIGHTS = [400, 700] as const;

export const OG_IMAGE_FONT_FAMILY = FONT_SOURCES.map(font => font.name).join(
  ", "
);

export async function loadOgImageFonts(
  requestUrl: URL
): Promise<OgImageFont[]> {
  const fonts = FONT_SOURCES.flatMap(source =>
    FONT_WEIGHTS.map(async weight => {
      const fontPath = getFontPathByWeight(
        fontData[source.cssVariable],
        weight,
        { format: source.format }
      );

      if (fontPath === undefined) {
        throw new Error(`Cannot find the ${source.name} ${weight} font path.`);
      }

      const data = await fetch(
        experimental_getFontFileURL(fontPath, requestUrl)
      ).then(res => res.arrayBuffer());

      return { name: source.name, data, weight, style: "normal" as const };
    })
  );

  return Promise.all(fonts);
}
