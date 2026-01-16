import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";
import { Boat } from "@/types/boat";

// Column mapping: English keys -> Vietnamese headers (from PDF schema)
export const COLUMN_MAPPING = {
  id: "ID", // Auto-generated ID for QR codes
  serial_number: "Số TT", // Column 3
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
  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const sheetId = process.env.GOOGLE_SHEET_ID;

  if (!serviceAccountEmail || !privateKey || !sheetId) {
    throw new Error("Missing required Google Sheets environment variables");
  }

  const serviceAccountAuth = new JWT({
    email: serviceAccountEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  const doc = new GoogleSpreadsheet(sheetId, serviceAccountAuth);
  await doc.loadInfo();

  return doc;
}

// Transform sheet row to Boat object
export function rowToBoat(row: any): Boat {
  return {
    id: row.get(COLUMN_MAPPING.id) || "",
    serial_number: row.get(COLUMN_MAPPING.serial_number) || "",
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

// Get boats sheet
export async function getBoatsSheet() {
  const doc = await getGoogleSheetsClient();
  const sheet = doc.sheetsByTitle["Boats"];

  if (!sheet) {
    throw new Error("Sheet 'Boats' not found");
  }

  return sheet;
}
