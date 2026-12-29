import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";
import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router";
import { blogsTableColumnsConfig } from "./blogsTableColumnDef";
import { Table } from "../../components/Table";

import { useGetBlogListQuery } from "../../services/blog";

export const BlogsTablePage = () => {
  const navigate = useNavigate();

  const { filters } = useFilters("search");
  const list = useGetBlogListQuery(filters);

  const handleNavigateToBlogDetail = useCallback(
    (blogId) => {
      navigate(`/blogs/${blogId}`);
      console.log(blogId);
    },
    [navigate],
  );

  const columnDefs = useMemo(
    () => blogsTableColumnsConfig(handleNavigateToBlogDetail),
    [handleNavigateToBlogDetail],
  );
  return (
    <ListBoundary query={list}>
      <Table
        data={list.data}
        columns={columnDefs}
        isFetching={list.isFetching}
      />
    </ListBoundary>
  );
};
