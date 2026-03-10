// import { useMemo } from "react";

// export const useCategoryFilters = (categories, filters) => {
//   const { main_category_id, category_id } = filters;

//   /* ---------- MAIN OPTIONS ---------- */

//   const mainOptions = useMemo(() => {
//     return [
//       { id: "", label: "Select Main Category" },
//       ...categories.mainCategories.map((m) => ({
//         id: m.id,
//         label: m.name,
//       })),
//     ];
//   }, [categories]);

//   /* ---------- CATEGORY OPTIONS ---------- */

//   const categoryOptions = useMemo(() => {
//     const filtered = main_category_id
//       ? categories.categories.filter(
//           (c) => c.parent_id === Number(main_category_id)
//         )
//       : categories.categories;

//     return [
//       { id: "", label: "Select Category" },
//       ...filtered.map((c) => ({
//         id: c.id,
//         label: c.name,
//       })),
//     ];
//   }, [categories, main_category_id]);

//   /* ---------- SUB CATEGORY OPTIONS ---------- */

//   const subCategoryOptions = useMemo(() => {
//     const filtered = category_id
//       ? categories.subCategories.filter(
//           (s) => s.parent_id === Number(category_id)
//         )
//       : categories.subCategories;

//     return [
//       { id: "", label: "Select Sub Category" },
//       ...filtered.map((s) => ({
//         id: s.id,
//         label: s.name,
//       })),
//     ];
//   }, [categories, category_id]);

//   return {
//     mainOptions,
//     categoryOptions,
//     subCategoryOptions,
//   };
// };