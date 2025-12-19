// src/theme/tokens.ts
export const tokens = {
  color: {
    brand: {
      navy: "#032251",
      blue: "#2176AE",
      sky:  "#57B8FF",
      gold: "#DD9D18",
      offWhite: "#FEFEFE",
    },
    state: {
      error: "#D64545", // restricted: text/icon/border only
    },
  },
  space: { 0:0, 1:4, 2:8, 3:12, 4:16, 5:20, 6:24, 7:28, 8:32, 10:40, 12:48 },
  radius: { sm:12, md:16, lg:24, xl:28, pill:999 },
  type: {
    h1: { size:24, weight:"800", lineHeight:30 },
    h2: { size:20, weight:"700", lineHeight:26 },
    h3: { size:18, weight:"700", lineHeight:24 },
    section: { size:16, weight:"600", lineHeight:22 },
    body: { size:14, weight:"400", lineHeight:20 },
    caption: { size:12, weight:"500", lineHeight:16 },
    micro: { size:11, weight:"600", lineHeight:14 },
    // Derived/Strong variants can be handled in usage or theme helper
  },
  motion: { fast:120, base:180, slow:240 },
} as const;

