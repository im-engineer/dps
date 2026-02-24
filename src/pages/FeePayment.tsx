import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { CreditCard, Search, Receipt, CheckCircle, AlertCircle, ShieldCheck, ArrowRight } from 'lucide-react';

const FeePayment: React.FC = () => {
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [admissionNo, setAdmissionNo] = useState('');
    const [dob, setDob] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!admissionNo || !dob) {
            setError('Please enter both Admission Number and Date of Birth.');
            return;
        }

        setIsLoading(true);
        // Mock API call
        setTimeout(() => {
            setIsLoading(false);
            if (admissionNo === 'DPS1234' || admissionNo.toLowerCase() === 'test') {
                setStep(2);
            } else {
                setError('Invalid Admission Number or Date of Birth. Please try again. (Hint: use DPS1234)');
            }
        }, 1500);
    };

    const handlePayment = () => {
        setIsLoading(true);
        // Mock payment processing
        setTimeout(() => {
            setIsLoading(false);
            setStep(3);
        }, 2000);
    };

    return (
        <div className="pt-24 pb-20 w-full animate-fade-in relative min-h-screen flex flex-col items-center">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 rounded-l-[100px] -z-10 transform translate-x-1/2" />

            <div className="container mx-auto px-4 md:px-8 relative z-10 w-full max-w-3xl mt-12 mb-20">
                <SectionHeading subtitle="Online Portal" title="Fee Payment" />

                <p className="text-center text-gray-600 mb-12 -mt-4 text-lg">
                    Securely pay your child's tuition and other fees online using our encrypted payment gateway.
                </p>

                {/* Progress Tracker */}
                <div className="flex justify-center items-center mb-12">
                    <div className="flex items-center w-full max-w-md">
                        <div className={`flex flex-col items-center relative z-10 ${step >= 1 ? 'text-primary-800' : 'text-gray-400'}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-colors ${step >= 1 ? 'bg-primary-800 text-white shadow-md' : 'bg-gray-200 text-gray-500'}`}>1</div>
                            <span className="text-xs font-medium text-center">Student Details</span>
                        </div>
                        <div className={`flex-1 h-1 mx-2 transition-colors ${step >= 2 ? 'bg-primary-800' : 'bg-gray-200'}`} />
                        <div className={`flex flex-col items-center relative z-10 ${step >= 2 ? 'text-primary-800' : 'text-gray-400'}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-colors ${step >= 2 ? 'bg-primary-800 text-white shadow-md' : 'bg-gray-200 text-gray-500'}`}>2</div>
                            <span className="text-xs font-medium text-center">Fee Dues</span>
                        </div>
                        <div className={`flex-1 h-1 mx-2 transition-colors ${step >= 3 ? 'bg-primary-800' : 'bg-gray-200'}`} />
                        <div className={`flex flex-col items-center relative z-10 ${step >= 3 ? 'text-primary-800' : 'text-gray-400'}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-colors ${step >= 3 ? 'bg-primary-800 text-white shadow-md' : 'bg-gray-200 text-gray-500'}`}>3</div>
                            <span className="text-xs font-medium text-center">Receipt</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 border border-gray-100 relative overflow-hidden">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                            >
                                <div className="flex items-center justify-center text-primary-900 mb-6">
                                    <ShieldCheck size={28} className="mr-2 text-gold-500" />
                                    <h3 className="text-2xl font-bold font-serif">Find Student Records</h3>
                                </div>

                                {error && (
                                    <div className="bg-red-50 text-red-700 p-4 rounded-lg flex items-start mb-6 border border-red-100">
                                        <AlertCircle size={20} className="mr-2 flex-shrink-0 mt-0.5" />
                                        <span className="text-sm">{error}</span>
                                    </div>
                                )}

                                <form onSubmit={handleSearch} className="space-y-6">
                                    <div>
                                        <label htmlFor="admissionNo" className="block text-sm font-medium text-gray-700 mb-2">
                                            Admission Number *
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                                <Search size={18} />
                                            </div>
                                            <input
                                                type="text"
                                                id="admissionNo"
                                                value={admissionNo}
                                                onChange={(e) => setAdmissionNo(e.target.value)}
                                                placeholder="e.g. DPS1234"
                                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none text-gray-800 placeholder-gray-400"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="dob" className="block text-sm font-medium text-gray-700 mb-2">
                                            Date of Birth *
                                        </label>
                                        <input
                                            type="date"
                                            id="dob"
                                            value={dob}
                                            onChange={(e) => setDob(e.target.value)}
                                            className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none text-gray-800"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full btn-primary py-4 text-lg rounded-xl flex items-center justify-center relative shadow-lg shadow-primary-900/20"
                                    >
                                        {isLoading ? (
                                            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        ) : (
                                            <>Search Records <ArrowRight size={18} className="ml-2" /></>
                                        )}
                                    </button>
                                </form>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                            >
                                <div className="text-center mb-8 border-b border-gray-100 pb-6">
                                    <h3 className="text-2xl font-bold text-primary-900 font-serif mb-2">Student Details</h3>
                                    <div className="text-gray-600">
                                        <p><span className="font-semibold text-gray-800">Name:</span> Aarav Sharma</p>
                                        <p><span className="font-semibold text-gray-800">Class:</span> X - B</p>
                                        <p><span className="font-semibold text-gray-800">Admission No:</span> {admissionNo || 'DPS1234'}</p>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                                        <Receipt size={20} className="mr-2 text-gold-600" /> Pending Dues
                                    </h4>
                                    <div className="bg-slate-50 rounded-xl p-6 border border-gray-200">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-gray-600">Tuition Fee (Q2 - Jul-Sep)</span>
                                            <span className="font-semibold text-gray-800">$1,200.00</span>
                                        </div>
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-gray-600">Transport Fee (Q2)</span>
                                            <span className="font-semibold text-gray-800">$300.00</span>
                                        </div>
                                        <div className="flex justify-between items-center mb-4">
                                            <span className="text-gray-600">Smart Lab Charges</span>
                                            <span className="font-semibold text-gray-800">$150.00</span>
                                        </div>
                                        <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                                            <span className="text-lg font-bold text-primary-900">Total Payable</span>
                                            <span className="text-xl font-bold text-gold-600">$1,650.00</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="btn-outline w-full sm:w-1/3 py-3"
                                    >
                                        Go Back
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handlePayment}
                                        disabled={isLoading}
                                        className="w-full sm:w-2/3 btn-primary py-3 rounded-xl flex items-center justify-center shadow-lg shadow-green-600/20 !bg-green-600 border-none hover:shadow-green-600/40 relative"
                                    >
                                        {isLoading ? (
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        ) : (
                                            <>
                                                <CreditCard size={18} className="mr-2" /> Pay $1,650.00 Now
                                            </>
                                        )}
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-8"
                            >
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle size={40} className="text-green-500" />
                                </div>
                                <h3 className="text-3xl font-bold text-gray-800 mb-2 font-serif">Payment Successful!</h3>
                                <p className="text-gray-500 mb-8">Thank you. Your fee payment of <span className="font-semibold text-gray-800">$1,650.00</span> has been received.</p>

                                <div className="bg-slate-50 rounded-xl p-6 border border-gray-200 mb-8 max-w-sm mx-auto text-left">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm text-gray-500">Transaction ID</span>
                                        <span className="text-sm font-mono font-medium text-gray-800">TXN-987654321</span>
                                    </div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm text-gray-500">Date</span>
                                        <span className="text-sm font-medium text-gray-800">{new Date().toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-500">Status</span>
                                        <span className="text-sm font-medium text-green-600 bg-green-100 px-2 py-0.5 rounded">Completed</span>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
                                    <button className="btn-outline py-3 px-6 flex items-center justify-center text-sm">
                                        <Receipt size={16} className="mr-2" /> Download Receipt
                                    </button>
                                    <button onClick={() => setStep(1)} className="btn-primary py-3 px-6 text-sm">
                                        Pay Another Fee
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Security badges */}
                <div className="flex justify-center items-center mt-8 space-x-6 text-gray-400">
                    <div className="flex items-center text-sm">
                        <ShieldCheck size={16} className="mr-1" /> 256-bit Encryption
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeePayment;
