import React, { useState } from 'react';
import { InputForm } from './components/InputForm';
import { QuoteDocument } from './components/QuoteDocument';
import { calculateQuote } from './services/pricingService';
import { QuoteInput, QuoteBreakdown } from './types';
import { Printer, ArrowLeft } from 'lucide-react';
import { IMAGES } from './constants';

function App() {
    const [quote, setQuote] = useState<QuoteBreakdown | null>(null);
    const [isCalculating, setIsCalculating] = useState(false);

    const handleCalculate = async (input: QuoteInput) => {
        setIsCalculating(true);
        // Simulate a small delay for better UX (perception of calculation)
        setTimeout(() => {
            const result = calculateQuote(input);
            setQuote(result);
            setIsCalculating(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 800);
    };

    const handleBack = () => {
        setQuote(null);
    };

    const handlePrint = () => {
        window.print();
    };

    if (quote) {
        return (
            <div className="min-h-screen bg-slate-100">
                {/* Print/Back Controls */}
                <div className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur shadow z-50 p-4 print:hidden">
                    <div className="container mx-auto flex justify-between items-center">
                        <button 
                            onClick={handleBack}
                            className="flex items-center text-slate-600 hover:text-venice-600 transition-colors font-medium"
                        >
                            <ArrowLeft className="w-5 h-5 mr-2" /> Back to Estimator
                        </button>
                        <div className="flex items-center space-x-4">
                            <span className="text-sm text-slate-500 hidden md:inline">Standard A4 Layout</span>
                            <button 
                                onClick={handlePrint}
                                className="bg-venice-900 text-white px-6 py-2 rounded-full font-medium flex items-center hover:bg-venice-800 transition-colors shadow-lg"
                            >
                                <Printer className="w-4 h-4 mr-2" /> Print / Save PDF
                            </button>
                        </div>
                    </div>
                </div>
                
                {/* Document Preview */}
                <div className="pt-20 pb-12 print:pt-0 print:pb-0">
                     <QuoteDocument data={quote} />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 font-sans">
            {/* Header */}
            <header className="bg-venice-900 text-white shadow-lg sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="bg-white rounded-lg p-1">
                            <img src={IMAGES.logo} alt="Venice Panjur" className="h-10 w-auto" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold leading-tight">Venice Panjur</h1>
                            <p className="text-xs text-venice-200">Professional Sales Architect</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-12 max-w-4xl">
                 <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-slate-800 mb-3">Create New Quote</h2>
                    <p className="text-slate-500 max-w-lg mx-auto">
                        Enter project specifications to generate a comprehensive, professional PDF proposal including technical details, warranties, and terms.
                    </p>
                 </div>
                 
                 <InputForm 
                    onCalculate={handleCalculate} 
                    isCalculating={isCalculating}
                />
            </main>
        </div>
    );
}

export default App;