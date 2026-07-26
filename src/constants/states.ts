/**
 * CivicSense AI - Official List of All 28 States and 8 Union Territories of India
 */

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
] as const;

export const INDIAN_UNION_TERRITORIES = [
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi (NCT)',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry'
] as const;

export const ALL_INDIAN_STATES_AND_UTS = [
  ...INDIAN_STATES,
  ...INDIAN_UNION_TERRITORIES
] as const;

export type IndianState = typeof INDIAN_STATES[number];
export type IndianUnionTerritory = typeof INDIAN_UNION_TERRITORIES[number];
export type IndianStateOrUT = typeof ALL_INDIAN_STATES_AND_UTS[number];
