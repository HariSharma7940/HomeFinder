import { AppNotification } from "@/types";

// Same 6 messages as the design, in the same order
export const notifications: AppNotification[] = [
  ["Luxury Hillside Residence", "Nagarkot Road, Bhaktapur"],
  ["Contemporary City Apartment", "Baneshwor, Kathmandu"],
  ["Modern Family House", "Bhaisepati, Lalitpur"],
  ["Luxury Hillside Residence", "Nagarkot Road, Bhaktapur"],
  ["Contemporary City Apartment", "Baneshwor, Kathmandu"],
  ["Modern Family House", "Bhaisepati, Lalitpur"],
].map(([title, place], i) => ({
  id: String(i + 1),
  title: "New property listed",
  message: `${title} is now available in ${place}.`,
  tag: "Recent Listing",
  read: false,
}));