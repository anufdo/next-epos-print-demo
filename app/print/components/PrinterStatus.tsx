"use client";

type Status = "idle" | "loading" | "connected" | "error";

interface PrinterStatusProps {
  status: Status;
}

export function PrinterStatus({ status }: PrinterStatusProps) {
  const getStatusColor = () => {
    switch (status) {
      case "idle":
        return "bg-gray-200 text-gray-700";
      case "loading":
        return "bg-yellow-200 text-yellow-800";
      case "connected":
        return "bg-green-200 text-green-800";
      case "error":
        return "bg-red-200 text-red-800";
      default:
        return "bg-gray-200 text-gray-700";
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case "idle":
        return "○";
      case "loading":
        return "◐";
      case "connected":
        return "●";
      case "error":
        return "✕";
      default:
        return "○";
    }
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor()}`}
    >
      <span className="text-lg">{getStatusIcon()}</span>
      <span className="capitalize">{status}</span>
    </div>
  );
}
