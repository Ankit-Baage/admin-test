import { createColumnHelper } from "@tanstack/react-table";
import {
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
} from "@heroicons/react/24/solid";

const columnHelper = createColumnHelper();

export const orderTableColumnsConfig = (handleNavigateToDetail) => [
  columnHelper.accessor("order_id", {
    header: "Order id",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
  }),
  columnHelper.accessor("num_of_items", {
    header: "Qty",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
  }),
  columnHelper.accessor("total_amount", {
    header: "Amount",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
  }),
  columnHelper.accessor("postal_code", {
    header: "PinCode",
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
  }),
  columnHelper.accessor("payment_status", {
    header: "Payment Status",
    cell: ({ getValue }) => {
      const status = getValue();
      const config = {
        pending: {
          label: "Pending",
          bg: "#FFF4E5",
          color: "#FF9500",
          Icon: ClockIcon,
        },
        paid: {
          label: "Paid",
          bg: "#E6F7EF",
          color: "#00A167",
          Icon: CheckCircleIcon,
        },
        cancelled: {
          label: "Cancelled",
          bg: "#FDECEA",
          color: "#D92D20",
          Icon: XCircleIcon,
        },
      }[status?.toLowerCase()];

      if (!config) return "-";
      const { label, bg, color, Icon } = config;

      return (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "4px 10px",
            borderRadius: "999px",
            fontSize: "12px",
            fontWeight: 500,
            backgroundColor: bg,
            color,
            whiteSpace: "nowrap",
          }}
        >
          <Icon style={{ width: 14, height: 14 }} />
          {label}
        </div>
      );
    },
    footer: (props) => props.column.id,
  }),
  columnHelper.accessor("order_status", {
    header: "Order Status",
    cell: ({ getValue }) => {
      const status = getValue();
      const config = {
        pending: {
          label: "Pending",
          bg: "#FFF4E5",
          color: "#FF9500",
          Icon: ClockIcon,
        },
        failed: {
          label: "Failed",
          bg: "#FDECEA",
          color: "#D92D20",
          Icon: XCircleIcon,
        },
        "cancellation requested": {
          label: "Cancellation Requested",
          bg: "#FFF0F6", // light pink background
          color: "#C21313", // bold red text
          Icon: XCircleIcon,
          border: "1px solid #C21313", // optional border to emphasize
        },
      }[status?.toLowerCase()];

      if (!config) return "-";
      const { label, bg, color, Icon, border } = config;

      return (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "4px 10px",
            borderRadius: "999px",
            fontSize: "12px",
            fontWeight: 500,
            backgroundColor: bg,
            color,
            whiteSpace: "nowrap",
            border: border || "none",
          }}
        >
          <Icon style={{ width: 14, height: 14 }} />
          {label}
        </div>
      );
    },
    footer: (props) => props.column.id,
  }),

  columnHelper.accessor("ordered_on", {
    header: "Ordered On",
    cell: (info) => {
      const timestamp = info.getValue();
      const date = new Date(timestamp * 1000);
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = String(date.getFullYear()).slice(2);
      return `${day}/${month}/${year}`;
    },
    footer: (props) => props.column.id,
  }),
  columnHelper.accessor("approval_status", {
    header: "Approval Status",
    cell: ({ getValue }) => {
      const status = getValue();
      const config = {
        pending: {
          label: "Pending",
          bg: "#FFF4E5",
          color: "#FF9500",
          Icon: ClockIcon,
        },
        approved: {
          label: "Approved",
          bg: "#E6F7EF",
          color: "#00A167",
          Icon: CheckCircleIcon,
        },
        rejected: {
          label: "Rejected",
          bg: "#FDECEA",
          color: "#D92D20",
          Icon: XCircleIcon,
        },
      }[status?.toLowerCase()];

      if (!config) return "-";
      const { label, bg, color, Icon } = config;

      return (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "4px 10px",
            borderRadius: "999px",
            fontSize: "12px",
            fontWeight: 500,
            backgroundColor: bg,
            color,
            whiteSpace: "nowrap",
          }}
        >
          <Icon style={{ width: 14, height: 14 }} />
          {label}
        </div>
      );
    },
    footer: (props) => props.column.id,
  }),
  columnHelper.display({
    id: "actions",
    header: <div style={{ textAlign: "center" }}>Action</div>,
    cell: (props) => (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <button
          style={{
            padding: "6px 12px",
            background: "linear-gradient(135deg, #2F3567 0%, #5561A0 100%)",
            color: "#FFFFFF",
            fontWeight: 500,
            fontSize: "13px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 2px 6px rgba(47,53,103,0.3)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(135deg, #5561A0 0%, #7B82C0 100%)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(47,53,103,0.35)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(135deg, #2F3567 0%, #5561A0 100%)";
            e.currentTarget.style.boxShadow = "0 2px 6px rgba(47,53,103,0.3)";
          }}
          onClick={() => handleNavigateToDetail(props.row.original.id)}
        >
          View Details
        </button>
      </div>
    ),
  }),
];
