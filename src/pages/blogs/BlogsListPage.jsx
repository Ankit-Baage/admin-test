import classes from "./blogsListPage.module.css";
import { BlogsFilterPage } from "./BlogsFilterPage";

import { BlogsTablePage } from "./BlogsTablePage";

export const BlogsListPage = () => {
  return (
    <div className={classes.box}>
      <BlogsFilterPage />
      <BlogsTablePage />
    </div>
  );
};
