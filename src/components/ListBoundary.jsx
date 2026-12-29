import { useEffect, useRef } from "react";

export function ListBoundary({ query, children }) {
  const sentinel = useRef(null);
  const { hasNextPage, fetchNextPage, isFetching, isError, data } = query;

  useEffect(() => {
    if (
      !sentinel.current ||
      !hasNextPage ||
      isFetching ||
      isError ||
      typeof IntersectionObserver === "undefined"
    )
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) fetchNextPage({ cancelRefetch: false });
      },
      { rootMargin: "200px" },
    );
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage, isFetching, isError]);

  if (query.isPending) return <div role="status">Loading...</div>;
  return (
    <>
      {data && children}
      {isError ? (
        <div role="alert">
          Unable to load results.{" "}
          <button
            type="button"
            onClick={() =>
              query.isFetchNextPageError ? fetchNextPage() : query.refetch()
            }
          >
            Retry
          </button>
        </div>
      ) : (
        hasNextPage && (
          <button
            type="button"
            ref={sentinel}
            disabled={isFetching}
            onClick={() => fetchNextPage({ cancelRefetch: false })}
          >
            {query.isFetchingNextPage ? "Loading..." : "Load more"}
          </button>
        )
      )}
    </>
  );
}
