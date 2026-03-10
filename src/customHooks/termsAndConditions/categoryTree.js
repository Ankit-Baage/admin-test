export const categories = {
  mainCategories: [
    { id: 1, name: "Electronics" },
    { id: 5, name: "IT" },
  ],

  categories: [
    { id: 2, name: "Smartphones", parent_id: 1 },
    { id: 6, name: "Feature phone", parent_id: 5 },
  ],

  subCategories: [
    { id: 3, name: "Spares", parent_id: 2, is_bulk: 0 },
    { id: 4, name: "Spares", parent_id: 2, is_bulk: 1 },
    { id: 7, name: "Spares", parent_id: 6, is_bulk: 0 },
  ],
};