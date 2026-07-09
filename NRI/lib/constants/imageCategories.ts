export const IMAGE_CATEGORIES = [
  {
    value: "logo",
    label: "🏫 College Logo",
    description: "College logo displayed in header and login page",
  },
  {
    value: "banner",
    label: "🖼 Homepage Banner",
    description: "Homepage slider/banner images",
  },
  {
    value: "latest-events",
    label: "🎉 Latest Events",
    description: "College events, seminars and workshops",
  },
  {
    value: "placements",
    label: "💼 Placements",
    description: "Placed students and company recruitment",
  },
  {
    value: "faculty",
    label: "👨‍🏫 Faculty",
    description: "Faculty members and HODs",
  },
  {
    value: "students",
    label: "👨‍🎓 Students",
    description: "Student activities and achievements",
  },
  {
    value: "campus",
    label: "🌳 Campus",
    description: "Campus buildings and infrastructure",
  },
  {
    value: "departments",
    label: "🏢 Departments",
    description: "Department images",
  },
  {
    value: "gallery",
    label: "📸 Gallery",
    description: "General gallery images",
  },
  {
    value: "notices",
    label: "📢 Notices",
    description: "Notice board images",
  },
] as const;

/**
 * API validation
 */
export const ALLOWED_CATEGORIES = IMAGE_CATEGORIES.map(
  (item) => item.value
);

/**
 * Category Type
 */
export type ImageCategory = (typeof IMAGE_CATEGORIES)[number]["value"];

/**
 * Find category by value
 */
export function getCategory(value: string) {
  return IMAGE_CATEGORIES.find(
    (category) => category.value === value
  );
}