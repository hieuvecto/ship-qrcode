import { COLUMN_MAPPING, rowToBoat } from "@/lib/google-sheets";

describe("google-sheets", () => {
  describe("COLUMN_MAPPING", () => {
    it("should have correct Vietnamese column headers", () => {
      expect(COLUMN_MAPPING.id).toBe("ID");
      expect(COLUMN_MAPPING.district).toBe("Quận/Huyện");
      expect(COLUMN_MAPPING.boat_number).toBe("Số đăng ký");
      expect(COLUMN_MAPPING.registration_date).toBe("Ngày đăng ký");
      expect(COLUMN_MAPPING.boat_type).toBe("Loại tàu");
      expect(COLUMN_MAPPING.main_job).toBe("Nghề chính");
      expect(COLUMN_MAPPING.side_job).toBe("Nghề phụ");
      expect(COLUMN_MAPPING.boat_members).toBe("Số thuyền viên");
      expect(COLUMN_MAPPING.owner_name).toBe("Tên chủ tàu");
      expect(COLUMN_MAPPING.citizen_id).toBe("CCCD/CMND");
      expect(COLUMN_MAPPING.address).toBe("Địa chỉ");
      expect(COLUMN_MAPPING.phone).toBe("Số điện thoại");
    });
  });

  describe("rowToBoat", () => {
    it("should transform row data to Boat object", () => {
      const mockRow = {
        get: jest.fn((key: string) => {
          const data: Record<string, string> = {
            ID: "1",
            "Quận/Huyện": "Sơn Trà",
            "Số đăng ký": "ĐN-12345",
            "Ngày đăng ký": "01/01/2024",
            "Loại tàu": "Tàu cá",
            "Nghề chính": "Đánh bắt cá",
            "Nghề phụ": "Không",
            "Số thuyền viên": "5",
            "Tên chủ tàu": "Nguyễn Văn A",
            "CCCD/CMND": "123456789",
            "Địa chỉ": "123 Đường ABC, Đà Nẵng",
            "Số điện thoại": "0901234567",
          };
          return data[key] || "";
        }),
      };

      const boat = rowToBoat(mockRow);

      expect(boat).toEqual({
        id: "1",
        district: "Sơn Trà",
        boat_number: "ĐN-12345",
        registration_date: "01/01/2024",
        boat_type: "Tàu cá",
        main_job: "Đánh bắt cá",
        side_job: "Không",
        boat_members: "5",
        owner_name: "Nguyễn Văn A",
        citizen_id: "123456789",
        address: "123 Đường ABC, Đà Nẵng",
        phone: "0901234567",
      });
    });

    it("should handle empty values", () => {
      const mockRow = {
        get: jest.fn(() => ""),
      };

      const boat = rowToBoat(mockRow);

      expect(boat).toEqual({
        id: "",
        district: "",
        boat_number: "",
        registration_date: "",
        boat_type: "",
        main_job: "",
        side_job: "",
        boat_members: "",
        owner_name: "",
        citizen_id: "",
        address: "",
        phone: "",
      });
    });
  });
});
