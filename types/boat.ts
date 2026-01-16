export interface Boat {
  id: string;
  district: string;
  boat_number: string;
  registration_date: string;
  boat_type: string;
  main_job: string;
  side_job: string;
  boat_members: string;
  owner_name: string;
  citizen_id: string;
  address: string;
  phone: string;
}

export interface BoatSearchParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface BoatListResponse {
  boats: Boat[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
