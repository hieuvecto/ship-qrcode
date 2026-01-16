import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";
import { Boat } from "@/types/boat";

// Column mapping: English keys -> Vietnamese headers
export const COLUMN_MAPPING = {
  id: "ID",
  district: "Quận/Huyện",
  boat_number: "Số đăng ký",
  registration_date: "Ngày đăng ký",
  boat_type: "Loại tàu",
  main_job: "Nghề chính",
  side_job: "Nghề phụ",
  boat_members: "Số thuyền viên",
  owner_name: "Tên chủ tàu",
  citizen_id: "CCCD/CMND",
  address: "Địa chỉ",
  phone: "Số điện thoại",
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
    district: row.get(COLUMN_MAPPING.district) || "",
    boat_number: row.get(COLUMN_MAPPING.boat_number) || "",
    registration_date: row.get(COLUMN_MAPPING.registration_date) || "",
    boat_type: row.get(COLUMN_MAPPING.boat_type) || "",
    main_job: row.get(COLUMN_MAPPING.main_job) || "",
    side_job: row.get(COLUMN_MAPPING.side_job) || "",
    boat_members: row.get(COLUMN_MAPPING.boat_members) || "",
    owner_name: row.get(COLUMN_MAPPING.owner_name) || "",
    citizen_id: row.get(COLUMN_MAPPING.citizen_id) || "",
    address: row.get(COLUMN_MAPPING.address) || "",
    phone: row.get(COLUMN_MAPPING.phone) || "",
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
