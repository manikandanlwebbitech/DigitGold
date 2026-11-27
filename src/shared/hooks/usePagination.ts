import { useState, useCallback } from 'react';

export interface UsePaginationOptions {
  initialPage?: number;
  pageSize?: number;
}

export function usePagination({
  initialPage = 1,
  pageSize = 15,
}: UsePaginationOptions = {}) {
  const [page, setPage] = useState<number>(initialPage);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const nextPage = useCallback(() => {
    if (hasMore) {
      setPage((prev) => prev + 1);
    }
  }, [hasMore]);

  const resetPage = useCallback(() => {
    setPage(initialPage);
    setHasMore(true);
  }, [initialPage]);

  return {
    page,
    pageSize,
    hasMore,
    setHasMore,
    nextPage,
    resetPage,
  };
}

export default usePagination;
