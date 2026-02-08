import { QuoteInput, QuoteBreakdown, FabricType, MotorType } from '../types';
import {
    PRICING_MATRICES,
    REMOTE_PRICING,
    getPriceFromMatrix,
    FUEL_CONSUMPTION_PER_100KM,
    DIESEL_PRICE_EUR,
    DAILY_TEAM_FOOD_COST_EUR,
    TEAM_SIZE,
    DEFAULT_HOTEL_PRICE_EUR,
    FIXED_TRIP_MULTIPLIER,
    INSTALLATION_PRICES
} from '../constants';

export const calculateQuote = (input: QuoteInput): QuoteBreakdown => {
    const { items, fabric, motor, remoteType, remoteQuantity, distanceKm, workDays, includeAccommodation, accommodationDays, estimatedHotelPriceEur, profitMargin, location, customerName, projectReference } = input;

    // 1. Product Cost
    let productCost = 0;
    let totalQuantity = 0;

    const itemizedProducts = items.map(item => {
        const matrix = PRICING_MATRICES[fabric][motor];
        const unitPrice = getPriceFromMatrix(item.width, item.height, matrix);
        const total = unitPrice * item.quantity;
        productCost += total;
        totalQuantity += item.quantity;

        return {
            dimensions: `${item.width} x ${item.height} cm`,
            unitPrice,
            quantity: item.quantity,
            total
        };
    });

    // 2. Remote Control Cost
    const remoteUnitCost = REMOTE_PRICING[motor][remoteType];
    const remoteCost = remoteUnitCost * remoteQuantity;

    // 3. Logistics & Fuel
    const distance = distanceKm || 0;
    const totalTripsKm = distance * FIXED_TRIP_MULTIPLIER;
    const fuelConsumedLiters = (totalTripsKm / 100) * FUEL_CONSUMPTION_PER_100KM;
    const fuelCost = fuelConsumedLiters * DIESEL_PRICE_EUR;

    // 4. Personnel Expenses
    const personnelCost = workDays * DAILY_TEAM_FOOD_COST_EUR;

    // 5. Accommodation (Konaklama)
    const hotelPrice = estimatedHotelPriceEur || DEFAULT_HOTEL_PRICE_EUR;
    const nights = includeAccommodation ? (accommodationDays || 1) : 0;
    const accommodationCost = TEAM_SIZE * nights * hotelPrice;

    // 6. Installation Cost (Montaj)
    const isIzmir = location.toLowerCase().includes("izmir");
    let installationCost = 0;

    // Find price bracket
    const bracket = INSTALLATION_PRICES.find(p => totalQuantity <= p.maxQty) || INSTALLATION_PRICES[INSTALLATION_PRICES.length - 1];

    installationCost = isIzmir ? bracket.izmir : bracket.outside;

    // 7. Calculate Overhead (Services + Remote + Profit)
    // We need to distribute these costs into the item unit prices.
    // Overhead = (Remote + Fuel + Personnel + Accommodation + Installation) + Profit Margin

    const baseServiceCost = remoteCost + fuelCost + personnelCost + accommodationCost + installationCost;

    // Calculate Raw Cost (Product + Services)
    const rawTotalCost = productCost + baseServiceCost;

    // Calculate Profit Amount based on the Raw Total
    // Profit = RawTotal * (Margin / 100)
    const profitAmount = rawTotalCost * (profitMargin / 100);

    // Total Price BEFORE VAT (Subtotal for the customer)
    const totalPreVat = rawTotalCost + profitAmount;

    // The amount we need to "hide" inside the product prices is:
    // TotalPreVat - RawProductCost
    // But wait, the unit price in the matrix is likely the raw product cost (or base sale price). 
    // Let's assume the matrix price is the BASE PRODUCT PRICE.
    // We need to scale each item's price so that the sum equals totalPreVat.

    // Scale Factor = TotalPreVat / ProductCost
    // If ProductCost is 0 (unlikely), avoid division by zero.
    const scaleFactor = productCost > 0 ? (totalPreVat / productCost) : 1;

    const distributedItemizedProducts = itemizedProducts.map(item => {
        const loadedUnitPrice = item.unitPrice * scaleFactor;
        const loadedTotal = loadedUnitPrice * item.quantity;

        return {
            ...item,
            unitPrice: loadedUnitPrice,
            total: loadedTotal
        };
    });

    // 8. VAT Calculation
    const vatRate = 0.20;
    const vatAmount = totalPreVat * vatRate;
    const finalPriceWithVat = totalPreVat + vatAmount;

    return {
        customerName,
        projectReference,
        fabric,
        motor,
        productCost, // Kept for reference
        remoteCost,
        logisticsCost: fuelCost,
        personnelCost,
        accommodationCost,
        accommodationDays: nights,
        installationCost,
        subtotalCost: totalPreVat, // Client sees this as the "Ara Toplam"
        profitAmount,
        finalOfferPrice: totalPreVat, // Legacy compatibility

        vatAmount,
        finalPriceWithVat,
        totalServiceCost: baseServiceCost,

        currency: '€',
        distanceUsed: distance,
        fuelConsumedLiters,
        fuelCost,
        totalTripsKm,
        hotelPriceUsed: hotelPrice,
        itemizedProducts: distributedItemizedProducts // Use the refactored items
    };
};