export const BROADCAST_EMPTY = {
  title_uz: "",
  title_ru: "",
  title_uz_cryl: "",
  body_uz: "",
  body_ru: "",
  body_uz_cryl: "",
};

export const BROADCAST_COLUMNS = [
  {
    title: "title_uz",
    titleLabel: "titleUz",
    body: "body_uz",
    bodyLabel: "bodyUz",
  },
  {
    title: "title_ru",
    titleLabel: "titleRu",
    body: "body_ru",
    bodyLabel: "bodyRu",
  },
  {
    title: "title_uz_cryl",
    titleLabel: "titleCryl",
    body: "body_uz_cryl",
    bodyLabel: "bodyCryl",
  },
] as const;
