import { useMemo } from "react";
import { useSearchParams } from "react-router";

const fields = {
  search: ["status", "search"],
  advertisement: ["category", "page"],
  seller: ["seller_id", "status"],
  terms: ["main_category_id", "category_id", "sub_category_id"],
  master: ["brand", "model", "spare"],
};

export function useFilters(scope = "search") {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => {
    const result = {};
    for (const key of fields[scope]) {
      if (scope === "master") {
        result[key] = params
          .getAll(key)
          .flatMap((value) => value.split(","))
          .filter(Boolean);
      } else if (params.get(key)) {
        result[key] = params.get(key);
      }
    }
    return result;
  }, [params, scope]);

  function setFilters(update) {
    const values = typeof update === "function" ? update(filters) : update;
    const next = new URLSearchParams(params);
    for (const key of fields[scope]) {
      if (!(key in values)) continue;
      const value = values[key];
      if (value == null || value === "" || value.length === 0) next.delete(key);
      else next.set(key, Array.isArray(value) ? value.join(",") : value);
    }
    setParams(next);
  }

  return {
    filters,
    setFilters,
    updateFilter: (key, value) => setFilters({ [key]: value }),
    clearAll: () =>
      setFilters(Object.fromEntries(fields[scope].map((key) => [key, null]))),
  };
}
