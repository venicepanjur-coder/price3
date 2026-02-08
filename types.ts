export enum FabricType {
  Copaco = 'Copaco',
  SergeFerrari = 'Serge Ferrari',
}

export enum MotorType {
  Somfy = 'Somfy',
  Mosel = 'Mosel',
}

export enum RemoteType {
  Channel1 = '1 Channel',
  Channel5 = '5 Channel',
  ChannelMulti = 'Multi Channel', // 9/15/16 depending on brand
}

export interface Dimensions {
  width: number; // cm
  height: number; // cm
  quantity: number;
}

export interface QuoteInput {
  customerName: string; // New
  projectReference: string; // New
  items: Dimensions[];
  fabric: FabricType;
  motor: MotorType;
  remoteType: RemoteType;
  remoteQuantity: number;
  origin: string;
  location: string;
  distanceKm?: number;
  workDays: number;
  includeAccommodation: boolean;
  accommodationDays: number;
  estimatedHotelPriceEur?: number;
  profitMargin: number; // Percentage
}

export interface QuoteBreakdown {
  customerName: string; // New
  projectReference: string; // New
  fabric: FabricType; // New: needed for quote specs
  motor: MotorType; // New: needed for quote specs
  productCost: number;
  remoteCost: number;
  logisticsCost: number;
  personnelCost: number;
  accommodationCost: number;
  installationCost: number;
  subtotalCost: number; // Sum of fully loaded item prices (Pre-VAT)
  profitAmount: number; // (Now distributed)
  finalOfferPrice: number; // Pre-VAT Total (Legacy field kept for compatibility but equals subtotalCost)

  // New Fields for Refactor
  vatAmount: number;
  finalPriceWithVat: number;
  totalServiceCost: number; // The hidden overhead amount

  accommodationDays: number;
  currency: string;
  distanceUsed: number;
  fuelConsumedLiters: number;
  fuelCost: number;
  totalTripsKm: number;
  hotelPriceUsed: number;
  itemizedProducts: {
    dimensions: string;
    unitPrice: number;
    quantity: number;
    total: number;
  }[];
}