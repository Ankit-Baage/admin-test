import { createList, createQuery, createMutation } from "./query";

export const useGetTermsAndConditionsListQuery = createList(
  "terms",
  "getTermsAndConditionsList",
  "terms_and_conditions",
  (responseData) => responseData?.data ?? [],
);

export const useGetTermsAndConditionsByIdQuery = createQuery(
  "terms",
  "getTermsAndConditionsById",
  (id) => `terms_and_conditions/${id}`,
  (responseData) => responseData?.data,
);

export const useCreateTermsAndConditionsMutation = createMutation(
  "terms",
  (body) => ({
    url: "terms_and_conditions",
    method: "POST",
    body,
  }),
);

export const useUpdateTermsAndConditionsMutation = createMutation(
  "terms",
  ({ id, body }) => ({
    url: `terms_and_conditions/${id}`,
    method: "PATCH",
    body,
  }),
);

export const useDeleteTermsAndConditionsMutation = createMutation(
  "terms",
  (id) => ({
    url: `terms_and_conditions/${id}`,
    method: "DELETE",
  }),
);

export const useGetTermsAndConditionsMenuQuery = createQuery(
  "terms",
  "getTermsAndConditionsMenu",
  () => "terms_and_conditions/ddl",
  (responseData) => {
    const items = [];
    for (const main of responseData?.data ?? []) {
      items.push({ id: main.id, name: main.label, parent_id: null, level: 1 });
      for (const cat of main.categories ?? []) {
        items.push({
          id: cat.id,
          name: cat.label,
          parent_id: main.id,
          level: 2,
        });
        for (const sub of cat.sub_categories ?? []) {
          items.push({
            id: sub.id,
            name: sub.label,
            parent_id: cat.id,
            level: 3,
          });
        }
      }
    }
    return items;
  },
);
