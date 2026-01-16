"use server";

import { unstable_cache } from "next/cache";
import { Boat, BoatListResponse } from "@/types/boat";
import { getBoatsSheet, rowToBoat } from "@/lib/google-sheets";
import { mockBoats } from "@/lib/mock-data";

// Cache duration: 60 seconds
const CACHE_REVALIDATE = 60;

// Check if we should use mock data (for local development)
const USE_MOCK_DATA = process.env.USE_MOCK_DATA === "true";

// Get single boat by ID
export async function getBoatById(id: string): Promise<Boat | null> {
  // Use mock data if enabled
  if (USE_MOCK_DATA) {
    const boat = mockBoats.find((b) => b.id === id);
    return boat || null;
  }

  return unstable_cache(
    async () => {
      try {
        const sheet = await getBoatsSheet();
        const rows = await sheet.getRows();

        const row = rows.find((r) => r.get("ID") === id);
        if (!row) {
          return null;
        }

        return rowToBoat(row);
      } catch (error) {
        console.error("Error fetching boat by ID:", error);
        throw new Error("Failed to fetch boat");
      }
    },
    [`boat-${id}`],
    {
      revalidate: CACHE_REVALIDATE,
      tags: [`boat-${id}`],
    }
  )();
}

// Get paginated boats with search
export async function getBoats(
  page: number = 1,
  limit: number = 20,
  search?: string
): Promise<BoatListResponse> {
  // Use mock data if enabled
  if (USE_MOCK_DATA) {
    let boats = [...mockBoats];

    // Apply search filter
    if (search && search.trim()) {
      const searchLower = search.toLowerCase().trim();
      boats = boats.filter(
        (boat) =>
          boat.boat_number.toLowerCase().includes(searchLower) ||
          boat.owner_name.toLowerCase().includes(searchLower)
      );
    }

    const total = boats.length;
    const totalPages = Math.ceil(total / limit);

    // Apply pagination
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedBoats = boats.slice(start, end);

    return {
      boats: paginatedBoats,
      total,
      page,
      limit,
      totalPages,
    };
  }

  const cacheKey = `boats-${page}-${limit}-${search || "all"}`;

  return unstable_cache(
    async () => {
      try {
        const sheet = await getBoatsSheet();
        const rows = await sheet.getRows();

        // Convert all rows to boats
        let boats: Boat[] = rows.map((row) => rowToBoat(row));

        // Apply search filter
        if (search && search.trim()) {
          const searchLower = search.toLowerCase().trim();
          boats = boats.filter(
            (boat) =>
              boat.boat_number.toLowerCase().includes(searchLower) ||
              boat.owner_name.toLowerCase().includes(searchLower)
          );
        }

        const total = boats.length;
        const totalPages = Math.ceil(total / limit);

        // Apply pagination
        const start = (page - 1) * limit;
        const end = start + limit;
        const paginatedBoats = boats.slice(start, end);

        return {
          boats: paginatedBoats,
          total,
          page,
          limit,
          totalPages,
        };
      } catch (error) {
        console.error("Error fetching boats:", error);
        throw new Error("Failed to fetch boats");
      }
    },
    [cacheKey],
    {
      revalidate: CACHE_REVALIDATE,
      tags: ["boats"],
    }
  )();
}

// Get total boat count
export async function getTotalBoatCount(): Promise<number> {
  // Use mock data if enabled
  if (USE_MOCK_DATA) {
    return mockBoats.length;
  }

  return unstable_cache(
    async () => {
      try {
        const sheet = await getBoatsSheet();
        const rows = await sheet.getRows();
        return rows.length;
      } catch (error) {
        console.error("Error fetching boat count:", error);
        return 0;
      }
    },
    ["boat-count"],
    {
      revalidate: CACHE_REVALIDATE,
      tags: ["boats"],
    }
  )();
}
