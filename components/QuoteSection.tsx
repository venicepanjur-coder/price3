import React from 'react';
import { QuoteBreakdown } from '../types';
import { FileText, Map, Users, Truck, Check, Hotel, Wrench, Wallet } from 'lucide-react';
import { FIXED_TRIP_MULTIPLIER } from '../constants';

interface QuoteSectionProps {
    data: QuoteBreakdown;
}

const formatCurrency = (val: number, currency: string) => {
    return new Intl.NumberFormat('en-DE', { style: 'currency', currency: 'EUR' }).format(val);
};

export const QuoteSection: React.FC<QuoteSectionProps> = ({ data }) => {
    return (
        <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-100 h-full">
            <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-6">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900">Estimation Quote</h2>
                    <p className="text-slate-500 mt-1">Venice Panjur Systems</p>
                </div>
                <div className="bg-venice-50 p-3 rounded-full">
                    <FileText className="w-8 h-8 text-venice-600" />
                </div>
            </div>

            {/* Product Summary */}
            <div className="mb-8">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Product Breakdown</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                            <tr>
                                <th className="px-4 py-3 rounded-l-lg">Item / Dimensions</th>
                                <th className="px-4 py-3 text-right">Unit Price</th>
                                <th className="px-4 py-3 text-right">Qty</th>
                                <th className="px-4 py-3 text-right rounded-r-lg">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.itemizedProducts.map((item, i) => (
                                <tr key={i}>
                                    <td className="px-4 py-3 font-medium text-slate-700">{item.dimensions}</td>
                                    <td className="px-4 py-3 text-right text-slate-600">{formatCurrency(item.unitPrice, data.currency)}</td>
                                    <td className="px-4 py-3 text-right text-slate-600">{item.quantity}</td>
                                    <td className="px-4 py-3 text-right font-medium text-slate-900">{formatCurrency(item.total, data.currency)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Cost Breakdown Cards */}
            <div className="grid grid-cols-1 gap-4 mb-8">
                <h3 className="text-lg font-semibold text-slate-800">Operational Costs (Maliyet)</h3>
                
                {/* Logistics */}
                <div className="flex items-start p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="bg-blue-100 p-2 rounded-lg mr-4">
                        <Truck className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                            <h4 className="font-semibold text-slate-800">Logistics & Fuel</h4>
                            <span className="font-bold text-slate-900">{formatCurrency(data.logisticsCost, data.currency)}</span>
                        </div>
                        <p className="text-xs text-slate-500">
                            {data.distanceUsed} km × {FIXED_TRIP_MULTIPLIER} trips = {data.totalTripsKm} km total
                        </p>
                        <p className="text-xs text-slate-500">
                            Est. {data.fuelConsumedLiters.toFixed(1)}L Diesel × 1.20€/L
                        </p>
                    </div>
                </div>

                {/* Installation (Montaj) */}
                <div className="flex items-start p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="bg-orange-100 p-2 rounded-lg mr-4">
                        <Wrench className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                            <h4 className="font-semibold text-slate-800">Installation (Montaj)</h4>
                            <span className="font-bold text-slate-900">{formatCurrency(data.installationCost, data.currency)}</span>
                        </div>
                        <p className="text-xs text-slate-500">
                           Based on location and quantity
                        </p>
                    </div>
                </div>

                {/* Personnel */}
                <div className="flex items-start p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="bg-green-100 p-2 rounded-lg mr-4">
                        <Users className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                            <h4 className="font-semibold text-slate-800">Personnel & Expenses</h4>
                            <span className="font-bold text-slate-900">{formatCurrency(data.personnelCost, data.currency)}</span>
                        </div>
                        <p className="text-xs text-slate-500">
                            3 Person Team / Daily Subsistence Allowance
                        </p>
                    </div>
                </div>

                {/* Accommodation (Conditional) */}
                {data.accommodationCost > 0 && (
                    <div className="flex items-start p-4 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="bg-yellow-100 p-2 rounded-lg mr-4">
                            <Hotel className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                                <h4 className="font-semibold text-slate-800">Accommodation</h4>
                                <span className="font-bold text-slate-900">{formatCurrency(data.accommodationCost, data.currency)}</span>
                            </div>
                            <p className="text-xs text-slate-500">
                                3 People × {data.accommodationDays} Night(s) × {formatCurrency(data.hotelPriceUsed, data.currency)}
                            </p>
                        </div>
                    </div>
                )}

                {/* Remote & Accessories */}
                <div className="flex items-start p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="bg-purple-100 p-2 rounded-lg mr-4">
                        <Check className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                            <h4 className="font-semibold text-slate-800">Remotes & Controls</h4>
                            <span className="font-bold text-slate-900">{formatCurrency(data.remoteCost, data.currency)}</span>
                        </div>
                        <p className="text-xs text-slate-500">
                           System Controls
                        </p>
                    </div>
                </div>
            </div>

            {/* Total Cost Calculation */}
            <div className="border-t border-slate-100 pt-4 mb-6">
                 <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-600 font-medium">Total Cost (Maliyet)</span>
                    <span className="text-slate-900 font-bold">{formatCurrency(data.subtotalCost, data.currency)}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-green-600 font-medium flex items-center">
                        <Wallet className="w-4 h-4 mr-1" />
                        Profit Amount
                    </span>
                    <span className="text-green-700 font-bold">+{formatCurrency(data.profitAmount, data.currency)}</span>
                </div>
            </div>

            {/* Final Offer */}
            <div className="bg-venice-900 p-6 rounded-lg text-white">
                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-venice-200 text-sm font-medium mb-1">Final Offer Price (Teklif Fiyatı)</p>
                        <p className="text-xs text-venice-300">Includes all costs + profit margin</p>
                    </div>
                    <div className="text-right">
                        <span className="block text-4xl font-bold tracking-tight">
                            {formatCurrency(data.finalOfferPrice, data.currency)}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};