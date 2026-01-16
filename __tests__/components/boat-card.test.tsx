import { render, screen } from "@testing-library/react";
import { BoatCard } from "@/components/boats/boat-card";
import { Boat } from "@/types/boat";
import { vi } from "@/locales/vi";

const mockBoat: Boat = {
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
};

describe("BoatCard", () => {
  it("should render all boat information", () => {
    render(<BoatCard boat={mockBoat} />);

    expect(screen.getByText(mockBoat.boat_number)).toBeInTheDocument();
    expect(screen.getByText(mockBoat.district)).toBeInTheDocument();
    expect(screen.getByText(mockBoat.registration_date)).toBeInTheDocument();
    expect(screen.getByText(mockBoat.boat_type)).toBeInTheDocument();
    expect(screen.getByText(mockBoat.main_job)).toBeInTheDocument();
    expect(screen.getByText(mockBoat.side_job)).toBeInTheDocument();
    expect(screen.getByText(mockBoat.boat_members)).toBeInTheDocument();
    expect(screen.getByText(mockBoat.owner_name)).toBeInTheDocument();
    expect(screen.getByText(mockBoat.citizen_id)).toBeInTheDocument();
    expect(screen.getByText(mockBoat.address)).toBeInTheDocument();
    expect(screen.getByText(mockBoat.phone)).toBeInTheDocument();
  });

  it("should render field labels", () => {
    render(<BoatCard boat={mockBoat} />);

    expect(screen.getByText(vi.boat.boatNumber)).toBeInTheDocument();
    expect(screen.getByText(vi.boat.district)).toBeInTheDocument();
    expect(screen.getByText(vi.boat.registrationDate)).toBeInTheDocument();
    expect(screen.getByText(vi.boat.boatType)).toBeInTheDocument();
    expect(screen.getByText(vi.boat.mainJob)).toBeInTheDocument();
    expect(screen.getByText(vi.boat.sideJob)).toBeInTheDocument();
    expect(screen.getByText(vi.boat.boatMembers)).toBeInTheDocument();
    expect(screen.getByText(vi.boat.ownerName)).toBeInTheDocument();
    expect(screen.getByText(vi.boat.citizenId)).toBeInTheDocument();
    expect(screen.getByText(vi.boat.address)).toBeInTheDocument();
    expect(screen.getByText(vi.boat.phone)).toBeInTheDocument();
  });

  it("should render boat ID badge", () => {
    render(<BoatCard boat={mockBoat} />);

    const badge = screen.getByText(mockBoat.id);
    expect(badge).toBeInTheDocument();
  });

  it("should render card title", () => {
    render(<BoatCard boat={mockBoat} />);

    expect(screen.getByText(vi.boat.title)).toBeInTheDocument();
  });

  it("matches snapshot", () => {
    const { container } = render(<BoatCard boat={mockBoat} />);
    expect(container).toMatchSnapshot();
  });
});
