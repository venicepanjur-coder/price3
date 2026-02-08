import React, { useState } from 'react';
import { Plus, Trash2, MapPin, Calculator, Loader2, ExternalLink, Hotel, MapPinHouse, TrendingUp, User, Briefcase } from 'lucide-react';
import { FabricType, MotorType, RemoteType, QuoteInput, Dimensions } from '../types';
import { getLogisticsData } from '../services/geminiService';
import { TURKISH_CITIES, DEFAULT_HOTEL_PRICE_EUR, DEFAULT_ORIGIN } from '../constants';

interface InputFormProps {
    onCalculate: (data: QuoteInput) => void;
    isCalculating: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onCalculate, isCalculating }) => {
    const [customerName, setCustomerName] = useState<string>('');
    const [projectReference, setProjectReference] = useState<string>('');
    const [items, setItems] = useState<Dimensions[]>([{ width: 2000, height: 2000, quantity: 1 }]);
    const [fabric, setFabric] = useState<FabricType>(FabricType.Copaco);
    const [motor, setMotor] = useState<MotorType>(MotorType.Somfy);
    const [remoteType, setRemoteType] = useState<RemoteType>(RemoteType.Channel1);
    const [remoteQuantity, setRemoteQuantity] = useState<number>(1);
    
    // Logistics state
    const [origin, setOrigin] = useState<string>(DEFAULT_ORIGIN);
    const [destination, setDestination] = useState<string>('');
    const [workDays, setWorkDays] = useState<number>(2);
    const [includeAccommodation, setIncludeAccommodation] = useState<boolean>(false);
    const [accommodationDays, setAccommodationDays] = useState<number>(1);
    
    // Profit
    const [profitMargin, setProfitMargin] = useState<number>(20);

    // Internal state for Gemini loading & grounding
    const [isValidatingLocation, setIsValidatingLocation] = useState(false);
    const [locationDistance, setLocationDistance] = useState<number | null>(null);
    const [hotelPrice, setHotelPrice] = useState<number | null>(null);
    const [groundingUrls, setGroundingUrls] = useState<{ title: string; uri: string }[]>([]);

    const handleAddItem = () => {
        setItems([...items, { width: 1000, height: 1000, quantity: 1 }]);
    };

    const handleRemoveItem = (index: number) => {
        if (items.length > 1) {
            setItems(items.filter((_, i) => i !== index));
        }
    };

    const handleItemChange = (index: number, field: keyof Dimensions, value: number) => {
        const newItems = [...items];
        newItems[index] = { ...newItems[index], [field]: value };
        setItems(newItems);
    };

    const handleCalculate = async () => {
        if (!origin || !destination) {
            alert("Please enter both origin and destination locations");
            return;
        }

        let distance = locationDistance;
        let currentHotelPrice = hotelPrice;

        // If we haven't fetched distance yet, or if distance is null (meaning locations might have changed)
        if (distance === null) {
            setIsValidatingLocation(true);
            setGroundingUrls([]); // Reset sources
            try {
                const result = await getLogisticsData(origin, destination);
                distance = result.distanceKm;
                currentHotelPrice = result.estimatedHotelPrice || DEFAULT_HOTEL_PRICE_EUR;
                
                setLocationDistance(distance);
                setHotelPrice(currentHotelPrice);
                
                if (result.groundingUrls) {
                    setGroundingUrls(result.groundingUrls);
                }
            } catch (e) {
                console.error(e);
                alert("Could not determine distance automatically. Please ensure API key is set or try major city names.");
                setIsValidatingLocation(false);
                return;
            }
            setIsValidatingLocation(false);
        }

        onCalculate({
            customerName: customerName || 'Valued Customer',
            projectReference: projectReference || 'Standard Quote',
            items,
            fabric,
            motor,
            remoteType,
            remoteQuantity,
            origin,
            location: destination,
            distanceKm: distance,
            workDays,
            includeAccommodation,
            accommodationDays,
            estimatedHotelPriceEur: currentHotelPrice || DEFAULT_HOTEL_PRICE_EUR,
            profitMargin
        });
    };

    // Helper to clear cached distance when locations change
    const onLocationChange = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
        setter(value);
        setLocationDistance(null);
        setHotelPrice(null);
        setGroundingUrls([]);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
            <h2 className="text-2xl font-semibold text-slate-800 mb-6 flex items-center">
                <Calculator className="w-6 h-6 mr-2 text-venice-600" />
                Project Details
            </h2>

            {/* Customer Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 p-4 bg-venice-50 rounded-lg border border-venice-100">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Customer Name</label>
                    <div className="relative">
                        <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                        <input 
                            type="text" 
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded pl-9 pr-4 py-2 text-sm focus:ring-2 focus:ring-venice-500 outline-none"
                            placeholder="John Doe"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Project Reference</label>
                    <div className="relative">
                        <Briefcase className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                        <input 
                            type="text" 
                            value={projectReference}
                            onChange={(e) => setProjectReference(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded pl-9 pr-4 py-2 text-sm focus:ring-2 focus:ring-venice-500 outline-none"
                            placeholder="Villa Renovation 2024"
                        />
                    </div>
                </div>
            </div>

            {/* Product Dimensions */}
            <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-600">Zip Screen Dimensions (mm)</label>
                    <button 
                        onClick={handleAddItem}
                        className="text-sm text-venice-600 hover:text-venice-700 font-medium flex items-center"
                    >
                        <Plus className="w-4 h-4 mr-1" /> Add Item
                    </button>
                </div>
                
                {items.map((item, index) => (
                    <div key={index} className="flex gap-4 items-end bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <div className="flex-1">
                            <label className="text-xs text-slate-500 block mb-1">Width (mm)</label>
                            <input 
                                type="number" 
                                value={item.width}
                                onChange={(e) => handleItemChange(index, 'width', Number(e.target.value))}
                                className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-venice-500 focus:border-transparent outline-none text-slate-900"
                                placeholder="Width"
                                min={1000}
                            />
                        </div>
                        <div className="flex-1">
                            <label className="text-xs text-slate-500 block mb-1">Height (mm)</label>
                            <input 
                                type="number" 
                                value={item.height}
                                onChange={(e) => handleItemChange(index, 'height', Number(e.target.value))}
                                className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-venice-500 focus:border-transparent outline-none text-slate-900"
                                placeholder="Height"
                                min={1000}
                            />
                        </div>
                        <div className="w-24">
                            <label className="text-xs text-slate-500 block mb-1">Qty</label>
                            <input 
                                type="number" 
                                value={item.quantity}
                                onChange={(e) => handleItemChange(index, 'quantity', Number(e.target.value))}
                                className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-venice-500 focus:border-transparent outline-none text-slate-900"
                                min={1}
                            />
                        </div>
                        {items.length > 1 && (
                            <button 
                                onClick={() => handleRemoveItem(index)}
                                className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {/* Specifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Fabric Selection</label>
                    <div className="flex gap-4">
                        {(Object.values(FabricType) as FabricType[]).map((f) => (
                            <button
                                key={f}
                                onClick={() => setFabric(f)}
                                className={`flex-1 py-3 px-4 rounded-lg border text-sm font-medium transition-all ${
                                    fabric === f 
                                    ? 'bg-venice-50 border-venice-500 text-venice-700 ring-1 ring-venice-500' 
                                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                                }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Motor System</label>
                    <div className="flex gap-4">
                        {(Object.values(MotorType) as MotorType[]).map((m) => (
                            <button
                                key={m}
                                onClick={() => setMotor(m)}
                                className={`flex-1 py-3 px-4 rounded-lg border text-sm font-medium transition-all ${
                                    motor === m 
                                    ? 'bg-venice-50 border-venice-500 text-venice-700 ring-1 ring-venice-500' 
                                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                                }`}
                            >
                                {m}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Remote Control Type</label>
                    <select 
                        value={remoteType}
                        onChange={(e) => setRemoteType(e.target.value as RemoteType)}
                        className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-venice-500 outline-none text-slate-900"
                    >
                        {Object.values(RemoteType).map((t) => (
                            <option key={t} value={t}>{t}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Remote Quantity</label>
                    <input 
                        type="number" 
                        value={remoteQuantity}
                        onChange={(e) => setRemoteQuantity(Number(e.target.value))}
                        className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-venice-500 outline-none text-slate-900"
                        min={1}
                    />
                </div>
            </div>

            {/* Logistics */}
            <div className="space-y-4 mb-8">
                <h3 className="text-lg font-medium text-slate-800 border-b pb-2">Logistics & Installation</h3>
                
                {/* Origins and Destinations */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Origin Location</label>
                        <div className="relative">
                            <MapPinHouse className="absolute left-3 top-2.5 w-5 h-5 text-slate-400 z-10" />
                            <input 
                                list="locations"
                                type="text"
                                value={origin}
                                onChange={(e) => onLocationChange(setOrigin, e.target.value)}
                                className="w-full bg-white border border-slate-300 rounded pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-venice-500 outline-none text-slate-900"
                                placeholder="e.g., İzmir, Bayraklı"
                            />
                        </div>
                    </div>

                    <div className="relative">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Installation Location</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-2.5 w-5 h-5 text-slate-400 z-10" />
                            <input 
                                list="locations"
                                type="text"
                                value={destination}
                                onChange={(e) => onLocationChange(setDestination, e.target.value)}
                                className="w-full bg-white border border-slate-300 rounded pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-venice-500 outline-none text-slate-900"
                                placeholder="e.g., Bodrum, Muğla"
                            />
                        </div>
                    </div>
                </div>

                <datalist id="locations">
                    {TURKISH_CITIES.map((city) => (
                        <option key={city} value={city} />
                    ))}
                </datalist>

                {/* Grounding Sources */}
                {groundingUrls.length > 0 && (
                    <div className="p-2 bg-blue-50 rounded border border-blue-100">
                        <p className="text-xs font-semibold text-blue-800 mb-1">Data Sources:</p>
                        <div className="flex flex-wrap gap-2">
                            {groundingUrls.map((source, idx) => (
                                <a 
                                    key={idx} 
                                    href={source.uri} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-xs text-blue-600 hover:text-blue-800 hover:underline flex items-center"
                                >
                                    <ExternalLink className="w-3 h-3 mr-1" />
                                    {source.title}
                                </a>
                            ))}
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Work Duration (Days)</label>
                        <input 
                            type="number" 
                            value={workDays}
                            onChange={(e) => setWorkDays(Math.max(2, Number(e.target.value)))}
                            className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-venice-500 outline-none text-slate-900"
                            min={2}
                        />
                        <p className="text-xs text-slate-500 mt-1">Minimum 2 days</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Accommodation</label>
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center p-2 border border-slate-300 rounded bg-white h-[42px]">
                                <input 
                                    type="checkbox"
                                    id="accommodation"
                                    checked={includeAccommodation}
                                    onChange={(e) => setIncludeAccommodation(e.target.checked)}
                                    className="w-5 h-5 text-venice-600 rounded border-slate-300 focus:ring-venice-500 mr-3"
                                />
                                <label htmlFor="accommodation" className="text-sm text-slate-700 flex items-center cursor-pointer select-none w-full">
                                    <Hotel className="w-4 h-4 mr-2 text-slate-500" />
                                    Include Hotel Stay
                                </label>
                            </div>
                            
                            {includeAccommodation && (
                                <div>
                                    <label className="text-xs text-slate-500 block mb-1">Number of Nights</label>
                                    <input 
                                        type="number" 
                                        value={accommodationDays}
                                        onChange={(e) => setAccommodationDays(Math.max(1, Number(e.target.value)))}
                                        className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-venice-500 outline-none text-slate-900"
                                        min={1}
                                        placeholder="Nights"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Profit Margin Section */}
                <div className="mt-6 border-t pt-4">
                     <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center">
                        <TrendingUp className="w-4 h-4 mr-1 text-venice-600" />
                        Profit Margin (%)
                    </label>
                    <div className="flex items-center gap-4">
                        <input 
                            type="range"
                            min="0"
                            max="100"
                            step="5"
                            value={profitMargin}
                            onChange={(e) => setProfitMargin(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-venice-600"
                        />
                        <div className="relative w-20">
                             <input 
                                type="number" 
                                value={profitMargin}
                                onChange={(e) => setProfitMargin(Math.max(0, Number(e.target.value)))}
                                className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-venice-500 outline-none text-slate-900 text-right pr-6"
                            />
                            <span className="absolute right-2 top-1.5 text-slate-500 text-xs">%</span>
                        </div>
                    </div>
                </div>

            </div>

            <button
                onClick={handleCalculate}
                disabled={isCalculating || isValidatingLocation}
                className="w-full bg-venice-600 hover:bg-venice-700 text-white font-semibold py-4 rounded-lg shadow-md transition-all flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
                {(isCalculating || isValidatingLocation) ? (
                    <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        {isValidatingLocation ? 'Fetching Data...' : 'Calculating Quote...'}
                    </>
                ) : (
                    'Generate Quote Document'
                )}
            </button>
        </div>
    );
};