import ExcelJS from "exceljs";

export const EXCEL_THEME = {
  fontFamily: "Segoe UI",
  primaryColor: "0F52BA",
  headerBorder: "0A3D8B",
  textRegular: "334155",
  zebraEven: "F8FAFC",
  white: "FFFFFF",
};

export const borderLight = {
  top: { style: "thin", color: { argb: "F1F5F9" } },
  bottom: { style: "thin", color: { argb: "E2E8F0" } },
  left: { style: "thin", color: { argb: "F1F5F9" } },
  right: { style: "thin", color: { argb: "F1F5F9" } },
} as const;

export function getStatusBadgeStyle(status: string) {
  const normalized = status.toUpperCase();
  switch (normalized) {
    case "COMPLETED":
      return { font: "15803D", bg: "DCFCE7" };
    case "CANCELLED":
      return { font: "B91C1C", bg: "FEE2E2" };
    case "NO_SHOW":
      return { font: "B45309", bg: "FEF3C7" };
    default:
      return { font: "475569", bg: "F1F5F9" };
  }
}

export function applyPremiumRowStyles(
  row: ExcelJS.Row,
  index: number,
  statusKey?: string,
) {
  row.height = 22;
  const isEven = index % 2 === 0;
  const rowBgColor = isEven ? EXCEL_THEME.zebraEven : EXCEL_THEME.white;

  row.eachCell((cell, colNumber) => {
    cell.font = {
      name: EXCEL_THEME.fontFamily,
      size: 10,
      color: { argb: EXCEL_THEME.textRegular },
    };
    cell.border = borderLight;
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: rowBgColor },
    };

    if (colNumber === 2 || colNumber === 9 || colNumber === 7) {
      cell.alignment = { vertical: "middle", horizontal: "center" };
    } else {
      cell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
    }

    if (colNumber === 9 && statusKey) {
      const badge = getStatusBadgeStyle(statusKey);
      cell.font = {
        name: EXCEL_THEME.fontFamily,
        size: 9,
        bold: true,
        color: { argb: badge.font },
      };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: badge.bg },
      };
    }
  });
}

export function applyPatientsRowStyles(
  row: ExcelJS.Row,
  index: number
) {
  row.height = 22;
  const isEven = index % 2 === 0;
  const rowBgColor = isEven ? EXCEL_THEME.zebraEven : EXCEL_THEME.white;

  row.eachCell((cell, colNumber) => {
    cell.font = {
      name: EXCEL_THEME.fontFamily,
      size: 10,
      color: { argb: EXCEL_THEME.textRegular },
    };
    cell.border = borderLight;
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: rowBgColor },
    };

    if (colNumber === 2 || colNumber === 8 || colNumber === 7) {
      cell.alignment = { vertical: "middle", horizontal: "center" };
    } else {
      cell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
    }
  });
}
