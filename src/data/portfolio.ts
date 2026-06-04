import p1 from "@/assets/property-1.jpg";
import p2 from "@/assets/property-2.jpg";
import p3 from "@/assets/property-3.jpg";
import storage from "@/assets/property-storage.jpg";

export type DealStatus = "current" | "closed";

export interface Deal {
  slug: string;
  name: string;
  location: string;
  units: string;
  status: string;
  statusType: DealStatus;
  image: string;
  metrics: { label: string; value: string }[];
}

export const deals: Deal[] = [
  {
    slug: "westminster-secure-storage",
    name: "Westminster Secure Storage",
    location: "Anna, TX",
    units: "121 Units",
    status: "Under Contract — Closing April 2026",
    statusType: "current",
    image: storage,
    metrics: [
      { label: "Purchase", value: "$899,000" },
      { label: "Land", value: "0.92 acres" },
      { label: "Rentable", value: "16,445 sqft" },
    ],
  },
  {
    slug: "edgewood-apartments",
    name: "Edgewood Apartments",
    location: "Sealy, TX",
    units: "136 Units",
    status: "Closing May 15",
    statusType: "current",
    image: p1,
    metrics: [
      { label: "Purchase", value: "$12.25M" },
      { label: "Occupancy", value: "~95%" },
      { label: "Avg Rent", value: "$1,140" },
    ],
  },
  {
    slug: "vail-apartments",
    name: "Vail Apartments",
    location: "Sealy, TX",
    units: "60 Units",
    status: "Purchased — June 2025",
    statusType: "current",
    image: p2,
    metrics: [
      { label: "Purchase", value: "$5.9M" },
      { label: "Avg CoC", value: "8.5%" },
      { label: "Equity Mult.", value: "2.3×" },
    ],
  },
  {
    slug: "creekside-at-chatham",
    name: "Creekside at Chatham",
    location: "Pittsboro, NC",
    units: "41 Units",
    status: "Purchased — May 2023",
    statusType: "current",
    image: p3,
    metrics: [
      { label: "IRR", value: "19%" },
      { label: "Total Return", value: "2.2×" },
      { label: "Pref Return", value: "7%" },
    ],
  },
  {
    slug: "the-hub",
    name: "The Hub",
    location: "Arlington, TX",
    units: "168 Units",
    status: "Purchased — Dec 2022",
    statusType: "current",
    image: p1,
    metrics: [
      { label: "IRR", value: "15%" },
      { label: "Total Return", value: "1.95×" },
      { label: "Pref Return", value: "5%" },
    ],
  },
  {
    slug: "tree-top-apartments",
    name: "Tree Top Apartments",
    location: "Grand Prairie, TX",
    units: "128 Units",
    status: "Purchased — Oct 2022",
    statusType: "current",
    image: p2,
    metrics: [
      { label: "IRR", value: "16.5%" },
      { label: "Total Return", value: "2.0×" },
      { label: "Pref Return", value: "6%" },
    ],
  },
  {
    slug: "1301-laura-lane",
    name: "1301 Laura Lane",
    location: "College Station, TX",
    units: "Single Family Rental",
    status: "Closed — Mar 2018",
    statusType: "closed",
    image: p3,
    metrics: [
      { label: "IRR", value: "16.5%" },
      { label: "Total Return", value: "1.6×" },
      { label: "Pref Return", value: "15%" },
    ],
  },
];
