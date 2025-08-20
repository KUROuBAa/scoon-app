// UI texts (公開: en/zh/es。ja は確認用でUIには使わない)
export const UI_TEXTS = {
  en: {
    main_chip: "MAIN — POLITICS & ECONOMY",
    region_chip: "REGION SLICE — DAILY ROTATION",
    light_chip: "Today’s Light (UTC)",
    edition_prefix: "Edition:",
    updates_suffix: "(updates at 00:00 UTC)",
    interested: "Interested",
    legend_prefix: "People who opened Scoon today (UTC):"
  },
  zh: {
    main_chip: "要闻 — 政治与经济",
    region_chip: "地区切片 — 每日轮播",
    light_chip: "今日之光（UTC）",
    edition_prefix: "版本：",
    updates_suffix: "（每日 00:00 UTC 更新）",
    interested: "关注",
    legend_prefix: "今日打开 Scoon 的人数（UTC）："
  },
  es: {
    main_chip: "PRINCIPAL — POLÍTICA Y ECONOMÍA",
    region_chip: "SECCIÓN REGIONAL — ROTACIÓN DIARIA",
    light_chip: "Luz de Hoy (UTC)",
    edition_prefix: "Edición:",
    updates_suffix: "(actualiza a las 00:00 UTC)",
    interested: "Interesado",
    legend_prefix: "Personas que abrieron Scoon hoy (UTC): "
  },
  // 日本語はUI非公開（確認用）。必要なら下をUIに使うよう切替可能。
  ja: {
    main_chip: "メイン — 政治・経済",
    region_chip: "地域断面 — 日替わり",
    light_chip: "今日の光（UTC）",
    edition_prefix: "版：",
    updates_suffix: "（毎日00:00 UTC更新）",
    interested: "関心あり",
    legend_prefix: "本日Scoonを開いた人数（UTC）："
  }
};

export function detectLang() {
  const url = new URL(window.location.href);
  const qlang = url.searchParams.get("lang");
  const allowed = ["en","zh","es"]; // 公開は3言語のみ
  if (qlang && allowed.includes(qlang)) return qlang;
  const nav = navigator.language.toLowerCase();
  for (const a of allowed) if (nav.startsWith(a)) return a;
  return "en"; // fallback
}