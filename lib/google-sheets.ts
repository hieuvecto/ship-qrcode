import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";
import { Boat } from "@/types/boat";
import { logger } from "./logger";

// Configuration: Header row index (1-based, default is 1)
// If your sheet has headers in row 5, set GOOGLE_SHEET_HEADER_ROW=5 in .env
const HEADER_ROW_INDEX = parseInt(process.env.GOOGLE_SHEET_HEADER_ROW || "1", 10);

// Column mapping: English keys -> Vietnamese headers (from PDF schema)
// Note: "ID" column does not exist in the actual sheet; we use "Số TT" (serial_number) as the primary identifier
export const COLUMN_MAPPING = {
  serial_number: "Số TT", // Column 3 - Used as primary identifier
  district: "Quận/huyện", // Column 4
  boat_number: "Số ĐK", // Column 5
  registration_date: "Ngày ĐK", // Column 6 (dd/mm/yyyy)
  boat_group: "Nhóm tàu", // Column 10
  main_job: "Nghề chính", // Column 11
  side_job: "Nghề phụ", // Column 12
  boat_members: "Số thuyền viên", // Column 13
  owner_name: "Chủ phương tiện", // Column 14
  citizen_id: "Số CMND", // Column 15
  phone: "Điện thoại", // Column 17
  address: "Địa chỉ", // Column 18
  inspection_number: "Số sổ đăng kiểm/Sổ QLKT", // Column 23
  inspection_expiry_date: "Ngày hết hạn đăng kiểm", // Column 26 (dd/mm/yyyy)
  boat_length: "Lmax (m)", // Column 37
  total_power: "Tổng công suất", // Column 37
} as const;

// Initialize Google Sheets client
export async function getGoogleSheetsClient() {
  logger.sheets.connectionStart();

  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const sheetId = process.env.GOOGLE_SHEET_ID;

  logger.debug("GoogleSheets", "Environment check", {
    hasEmail: !!serviceAccountEmail,
    hasPrivateKey: !!privateKey,
    hasSheetId: !!sheetId,
    sheetId: sheetId ? `${sheetId.substring(0, 10)}...` : "missing",
  });

  if (!serviceAccountEmail || !privateKey || !sheetId) {
    const missing = [];
    if (!serviceAccountEmail) missing.push("GOOGLE_SERVICE_ACCOUNT_EMAIL");
    if (!privateKey) missing.push("GOOGLE_PRIVATE_KEY");
    if (!sheetId) missing.push("GOOGLE_SHEET_ID");

    logger.error("GoogleSheets", `Missing environment variables: ${missing.join(", ")}`);
    throw new Error("Missing required Google Sheets environment variables");
  }

  try {
    const serviceAccountAuth = new JWT({
      email: serviceAccountEmail,
      key: privateKey,
      scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
    });

    const doc = new GoogleSpreadsheet(sheetId, serviceAccountAuth);
    await doc.loadInfo();

    logger.debug("GoogleSheets", "Document loaded", {
      title: doc.title,
      sheetCount: doc.sheetCount,
    });

    return doc;
  } catch (error) {
    logger.sheets.connectionError(error);
    throw error;
  }
}

// Transform sheet row to Boat object
// Note: We use serial_number (Số TT) as the id field since the sheet doesn't have an "ID" column
export function rowToBoat(row: any): Boat {
  const serialNumber = row.get(COLUMN_MAPPING.serial_number) || "";

  return {
    id: serialNumber, // Use serial_number as the primary identifier
    serial_number: serialNumber,
    district: row.get(COLUMN_MAPPING.district) || "",
    boat_number: row.get(COLUMN_MAPPING.boat_number) || "",
    registration_date: row.get(COLUMN_MAPPING.registration_date) || "",
    boat_group: row.get(COLUMN_MAPPING.boat_group) || "",
    main_job: row.get(COLUMN_MAPPING.main_job) || "",
    side_job: row.get(COLUMN_MAPPING.side_job) || "",
    boat_members: row.get(COLUMN_MAPPING.boat_members) || "",
    owner_name: row.get(COLUMN_MAPPING.owner_name) || "",
    citizen_id: row.get(COLUMN_MAPPING.citizen_id) || "",
    phone: row.get(COLUMN_MAPPING.phone) || "",
    address: row.get(COLUMN_MAPPING.address) || "",
    inspection_number: row.get(COLUMN_MAPPING.inspection_number) || "",
    inspection_expiry_date: row.get(COLUMN_MAPPING.inspection_expiry_date) || "",
    boat_length: row.get(COLUMN_MAPPING.boat_length) || "",
    total_power: row.get(COLUMN_MAPPING.total_power) || "",
  };
}

// Get boats sheet with header row configuration
export async function getBoatsSheet() {
  const doc = await getGoogleSheetsClient();
  const sheetName = process.env.GOOGLE_SHEET_NAME || "Boats";

  logger.debug("GoogleSheets", `Looking for sheet: "${sheetName}"`);
  logger.debug("GoogleSheets", `Available sheets: ${Object.keys(doc.sheetsByTitle).join(", ")}`);

  const sheet = doc.sheetsByTitle[sheetName];

  if (!sheet) {
    logger.error("GoogleSheets", `Sheet "${sheetName}" not found. Available: ${Object.keys(doc.sheetsByTitle).join(", ")}`);
    throw new Error(`Sheet "${sheetName}" not found`);
  }

  logger.sheets.connectionSuccess(sheetName);

  // CRITICAL: Set the header row index before loading rows
  // This tells google-spreadsheet which row contains the headers
  if (HEADER_ROW_INDEX !== 1) {
    logger.info("GoogleSheets", `Setting header row to index ${HEADER_ROW_INDEX} (1-based row number)`);

    // Load the sheet with the correct header row
    await sheet.loadHeaderRow(HEADER_ROW_INDEX - 1); // API uses 0-based index

    // Log the actual headers found
    const headerValues = sheet.headerValues;
    logger.sheets.headerInfo(headerValues);
    logger.debug("GoogleSheets", `Total headers found: ${headerValues.length}`);
  }

  return sheet;
}
