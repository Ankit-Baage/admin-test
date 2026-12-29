import { render, screen } from "@testing-library/react";
import { createColumnHelper } from "@tanstack/react-table";
import { Table } from "../components/Table";

test("renders headers and updates rows when data arrives", () => {
  const columns = [
    createColumnHelper().accessor("name", {
      header: "Name",
      cell: (info) => info.getValue(),
    }),
  ];
  const { rerender } = render(<Table columns={columns} data={[]} />);
  expect(screen.getByText("No Data Available")).toBeInTheDocument();
  rerender(<Table columns={columns} data={[{ name: "Phone" }]} />);
  expect(screen.getByRole("columnheader")).toHaveTextContent("Name");
  expect(screen.getByRole("cell")).toHaveTextContent("Phone");
});
