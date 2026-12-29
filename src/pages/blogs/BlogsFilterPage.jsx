import { useFilters } from "../../customHooks/useFilters";

import classes from "./blogsFilterPage.module.css";
import { SearchInput } from "../../components/shared/SearchInput";
import { useNavigate } from "react-router";
import { CustomDropdown } from "../../components/CustomDropdown";

const blogStatusOptions = [
  { id: "", label: "Select Status" },
  { id: "0", label: "Active" },
  { id: "1", label: "Inactive" },
];

export const BlogsFilterPage = () => {
  const navigate = useNavigate();
  const {
    filters: { status, search },
    updateFilter,
  } = useFilters();

  const handleAddBlog = () => {
    navigate("/blogs/add");
  };

  return (
    <div className={classes.box}>
      <div className={classes.box__content}>
        <h1 className={classes.box__content__title}>Blogs</h1>
      </div>
      <div className={classes.box__content}>
        <SearchInput
          placeholder="Search by Blog Id"
          value={search || ""}
          onSearch={(text) => updateFilter("search", text)}
          onClear={() => updateFilter("search", "")}
        />
      </div>
      <div className={classes.box__content__dropdown}>
        <CustomDropdown
          id="status"
          label="Select Status"
          options={blogStatusOptions}
          selectedId={status || ""}
          onSelection={(_, value) => updateFilter("status", value)}
        />
      </div>

      <button className={classes.box__btn} onClick={handleAddBlog}>
        Create Blog
      </button>
    </div>
  );
};
