import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import Cookies from "js-cookie";
import { baseUrl, version, mode, role } from "../config/config";

const apiRoot = baseUrl + version + mode + role;

async function request(input, signal, page) {
  const {
    url,
    method = "GET",
    params,
    body,
  } = typeof input === "string" ? { url: input } : input;
  const path = /^https?:\/\//.test(url)
    ? url
    : apiRoot + url.replace(/^\//, "");
  const target = new URL(path, window.location.origin);
  for (const [key, value] of Object.entries({ ...params, ...page })) {
    if (
      value != null &&
      value !== "" &&
      !(Array.isArray(value) && !value.length)
    )
      target.searchParams.set(key, value);
  }
  const token = Cookies.get("token");
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const json = body != null && !(body instanceof FormData);
  if (json) headers["Content-Type"] = "application/json";
  const response = await fetch(target, {
    method,
    headers,
    signal,
    body: json ? JSON.stringify(body) : body,
  });
  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch (error) {
      if (response.ok) throw error;
      data = text;
    }
  }
  if (!response.ok) {
    throw Object.assign(new Error(`HTTP ${response.status}`), {
      status: response.status,
      data,
    });
  }
  return data;
}

const identity = (value) => value;

export function createQuery(group, name, endpoint, transform = identity) {
  return function useResource(args, { enabled = true } = {}) {
    return useQuery({
      queryKey: [group, name, args],
      enabled,
      queryFn: async ({ signal }) =>
        transform(await request(endpoint(args), signal)) ?? null,
    });
  };
}

function nextPage(page, _pages, _cursor, cursors) {
  if (
    page.hasMore === false ||
    page.hasMore === 0 ||
    page.nextCursor == null ||
    page.nextCursor === "" ||
    cursors.some((previous) => String(previous) === String(page.nextCursor))
  )
    return undefined;
  return page.nextCursor;
}

export function createList(group, name, endpoint, transform, idField = "id") {
  const combinePages = ({ pages }) => {
    const rows = new Map();
    for (const page of pages) {
      for (const row of page.rows) rows.set(row[idField] ?? row, row);
    }
    return Array.from(rows.values());
  };
  return function useList(args, { enabled = true } = {}) {
    return useInfiniteQuery({
      queryKey: [group, name, args],
      enabled,
      initialPageParam: 0,
      queryFn: async ({ signal, pageParam }) => {
        const input =
          typeof endpoint === "function"
            ? endpoint(args)
            : { url: endpoint, params: args };
        const response = await request(input, signal, {
          cursor: pageParam,
          pagination: 25,
        });
        return {
          rows: transform(response) ?? [],
          nextCursor: response.nextCursor,
          hasMore: response.hasMore,
        };
      },
      getNextPageParam: nextPage,
      select: combinePages,
    });
  };
}

export function createMutation(group, endpoint, onSuccess) {
  return function useResourceMutation() {
    const client = useQueryClient();
    return useMutation({
      mutationFn: (args) => request(endpoint(args)),
      onSuccess(data) {
        onSuccess?.(data);
        if (group) client.invalidateQueries({ queryKey: [group] });
      },
    });
  };
}
