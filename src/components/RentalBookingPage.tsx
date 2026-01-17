import { useState } from 'react';
import { ArrowLeft, Calendar, CreditCard, Users, Shield, AlertCircle } from 'lucide-react';

interface RentalItem {
  id: string;
  name: string;
  price: number;
  image: string;
  capacity?: number;
}

interface RentalBookingPageProps {
  rentalItem: RentalItem;
  rentalType: 'tent' | 'gear' | 'villa';
  onBack: () => void;
  onProceedToPayment: (bookingData: RentalBookingData) => void;
}

export interface RentalBookingData {
  firstName: string;
  lastName: string;
  aadhaarNumber: string;
  panNumber: string;
  whatsappNumber: string;
  quantity: number;
  rentalDays: number;
  pickupDate: string;
  returnDate: string;
  deliveryOption: 'pickup' | 'delivery';
  deliveryAddress?: string;
  paymentMethod: 'upi' | 'debit' | 'credit';
  totalAmount: number;
  securityDeposit: number;
}

export function RentalBookingPage({ rentalItem, rentalType, onBack, onProceedToPayment }: RentalBookingPageProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    aadhaarNumber: '',
    panNumber: '',
    whatsappNumber: '',
    quantity: 1,
    rentalDays: 1,
    pickupDate: '',
    returnDate: '',
    deliveryOption: 'pickup' as 'pickup' | 'delivery',
    deliveryAddress: '',
    paymentMethod: 'upi' as 'upi' | 'debit' | 'credit',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const securityDeposit = rentalType === 'villa' ? 5000 : 1000;
  const deliveryCharge = formData.deliveryOption === 'delivery' ? 200 : 0;
  const totalAmount = (rentalItem.price * formData.quantity * formData.rentalDays) + deliveryCharge;

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    
    if (!formData.aadhaarNumber.match(/^\d{12}$/)) {
      newErrors.aadhaarNumber = 'Enter valid 12-digit Aadhaar number';
    }
    
    if (!formData.panNumber.match(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/)) {
      newErrors.panNumber = 'Enter valid PAN number (e.g., ABCDE1234F)';
    }
    
    if (!formData.whatsappNumber.match(/^[6-9]\d{9}$/)) {
      newErrors.whatsappNumber = 'Enter valid 10-digit WhatsApp number';
    }

    if (!formData.pickupDate) newErrors.pickupDate = 'Pickup date is required';
    if (!formData.returnDate) newErrors.returnDate = 'Return date is required';

    if (formData.deliveryOption === 'delivery' && !formData.deliveryAddress.trim()) {
      newErrors.deliveryAddress = 'Delivery address is required';
    }

    if (formData.pickupDate && formData.returnDate) {
      const pickup = new Date(formData.pickupDate);
      const returnDate = new Date(formData.returnDate);
      if (returnDate <= pickup) {
        newErrors.returnDate = 'Return date must be after pickup date';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      const bookingData: RentalBookingData = {
        ...formData,
        totalAmount,
        securityDeposit,
      };
      onProceedToPayment(bookingData);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf7]">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-16">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-[#2d5f3f] transition-colors"
            >
              <ArrowLeft className="size-5" />
              <span className="text-sm">Back</span>
            </button>
            <div className="h-8 w-px bg-gray-200" />
            <h1 className="text-lg sm:text-xl text-gray-900">Rental Booking</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl text-[#2d5f3f] mb-6 flex items-center gap-2">
                  <Shield className="size-5" />
                  Personal Information
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">First Name *</label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className={`w-full rounded-lg border ${errors.firstName ? 'border-red-500' : 'border-gray-300'} px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]/20`}
                      placeholder="Enter first name"
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="size-3" />
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Last Name *</label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className={`w-full rounded-lg border ${errors.lastName ? 'border-red-500' : 'border-gray-300'} px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]/20`}
                      placeholder="Enter last name"
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="size-3" />
                        {errors.lastName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Aadhaar Card Number *</label>
                    <input
                      type="text"
                      value={formData.aadhaarNumber}
                      onChange={(e) => handleInputChange('aadhaarNumber', e.target.value.replace(/\D/g, '').slice(0, 12))}
                      className={`w-full rounded-lg border ${errors.aadhaarNumber ? 'border-red-500' : 'border-gray-300'} px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]/20`}
                      placeholder="1234 5678 9012"
                      maxLength={12}
                    />
                    {errors.aadhaarNumber && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="size-3" />
                        {errors.aadhaarNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">PAN Card Number *</label>
                    <input
                      type="text"
                      value={formData.panNumber}
                      onChange={(e) => handleInputChange('panNumber', e.target.value.toUpperCase().slice(0, 10))}
                      className={`w-full rounded-lg border ${errors.panNumber ? 'border-red-500' : 'border-gray-300'} px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]/20`}
                      placeholder="ABCDE1234F"
                      maxLength={10}
                    />
                    {errors.panNumber && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="size-3" />
                        {errors.panNumber}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">WhatsApp Number *</label>
                    <input
                      type="tel"
                      value={formData.whatsappNumber}
                      onChange={(e) => handleInputChange('whatsappNumber', e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className={`w-full rounded-lg border ${errors.whatsappNumber ? 'border-red-500' : 'border-gray-300'} px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]/20`}
                      placeholder="9876543210"
                      maxLength={10}
                    />
                    {errors.whatsappNumber && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="size-3" />
                        {errors.whatsappNumber}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Rental Details */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl text-[#2d5f3f] mb-6 flex items-center gap-2">
                  <Calendar className="size-5" />
                  Rental Details
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Quantity *</label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleInputChange('quantity', Math.max(1, formData.quantity - 1))}
                        className="size-10 rounded-lg border border-gray-300 hover:bg-gray-50 flex items-center justify-center"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={formData.quantity}
                        onChange={(e) => handleInputChange('quantity', Math.max(1, parseInt(e.target.value) || 1))}
                        className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-center focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]/20"
                        min="1"
                      />
                      <button
                        type="button"
                        onClick={() => handleInputChange('quantity', formData.quantity + 1)}
                        className="size-10 rounded-lg border border-gray-300 hover:bg-gray-50 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Rental Days *</label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleInputChange('rentalDays', Math.max(1, formData.rentalDays - 1))}
                        className="size-10 rounded-lg border border-gray-300 hover:bg-gray-50 flex items-center justify-center"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={formData.rentalDays}
                        onChange={(e) => handleInputChange('rentalDays', Math.max(1, parseInt(e.target.value) || 1))}
                        className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-center focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]/20"
                        min="1"
                      />
                      <button
                        type="button"
                        onClick={() => handleInputChange('rentalDays', formData.rentalDays + 1)}
                        className="size-10 rounded-lg border border-gray-300 hover:bg-gray-50 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Pickup Date *</label>
                    <input
                      type="date"
                      value={formData.pickupDate}
                      onChange={(e) => handleInputChange('pickupDate', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className={`w-full rounded-lg border ${errors.pickupDate ? 'border-red-500' : 'border-gray-300'} px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]/20`}
                    />
                    {errors.pickupDate && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="size-3" />
                        {errors.pickupDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Return Date *</label>
                    <input
                      type="date"
                      value={formData.returnDate}
                      onChange={(e) => handleInputChange('returnDate', e.target.value)}
                      min={formData.pickupDate || new Date().toISOString().split('T')[0]}
                      className={`w-full rounded-lg border ${errors.returnDate ? 'border-red-500' : 'border-gray-300'} px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]/20`}
                    />
                    {errors.returnDate && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="size-3" />
                        {errors.returnDate}
                      </p>
                    )}
                  </div>
                </div>

                {/* Delivery Option */}
                <div className="mt-4">
                  <label className="block text-sm text-gray-700 mb-3">Delivery Option *</label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${formData.deliveryOption === 'pickup' ? 'border-[#2d5f3f] bg-[#2d5f3f]/5' : 'border-gray-200'}`}>
                      <input
                        type="radio"
                        name="deliveryOption"
                        value="pickup"
                        checked={formData.deliveryOption === 'pickup'}
                        onChange={(e) => handleInputChange('deliveryOption', e.target.value)}
                        className="text-[#2d5f3f]"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Office Pickup</p>
                        <p className="text-xs text-gray-600">Free</p>
                      </div>
                    </label>

                    <label className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${formData.deliveryOption === 'delivery' ? 'border-[#2d5f3f] bg-[#2d5f3f]/5' : 'border-gray-200'}`}>
                      <input
                        type="radio"
                        name="deliveryOption"
                        value="delivery"
                        checked={formData.deliveryOption === 'delivery'}
                        onChange={(e) => handleInputChange('deliveryOption', e.target.value)}
                        className="text-[#2d5f3f]"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Home Delivery</p>
                        <p className="text-xs text-gray-600">₹200</p>
                      </div>
                    </label>
                  </div>

                  {formData.deliveryOption === 'delivery' && (
                    <div className="mt-4">
                      <label className="block text-sm text-gray-700 mb-2">Delivery Address *</label>
                      <textarea
                        value={formData.deliveryAddress}
                        onChange={(e) => handleInputChange('deliveryAddress', e.target.value)}
                        className={`w-full rounded-lg border ${errors.deliveryAddress ? 'border-red-500' : 'border-gray-300'} px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]/20`}
                        rows={3}
                        placeholder="Enter complete delivery address"
                      />
                      {errors.deliveryAddress && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="size-3" />
                          {errors.deliveryAddress}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl text-[#2d5f3f] mb-6 flex items-center gap-2">
                  <CreditCard className="size-5" />
                  Payment Method
                </h2>

                <div className="grid gap-3 sm:grid-cols-3">
                  <label className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${formData.paymentMethod === 'upi' ? 'border-[#2d5f3f] bg-[#2d5f3f]/5' : 'border-gray-200'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                      className="text-[#2d5f3f]"
                    />
                    <span className="text-sm font-medium text-gray-900">UPI</span>
                  </label>

                  <label className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${formData.paymentMethod === 'debit' ? 'border-[#2d5f3f] bg-[#2d5f3f]/5' : 'border-gray-200'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="debit"
                      checked={formData.paymentMethod === 'debit'}
                      onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                      className="text-[#2d5f3f]"
                    />
                    <span className="text-sm font-medium text-gray-900">Debit Card</span>
                  </label>

                  <label className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${formData.paymentMethod === 'credit' ? 'border-[#2d5f3f] bg-[#2d5f3f]/5' : 'border-gray-200'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="credit"
                      checked={formData.paymentMethod === 'credit'}
                      onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                      className="text-[#2d5f3f]"
                    />
                    <span className="text-sm font-medium text-gray-900">Credit Card</span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-8 py-4 text-base text-white hover:shadow-xl hover:shadow-[#2d5f3f]/30 transition-all duration-300"
              >
                Proceed to Payment
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl text-[#2d5f3f] mb-6">Rental Summary</h2>

              {/* Item Details */}
              <div className="mb-6">
                <img
                  src={rentalItem.image}
                  alt={rentalItem.name}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                <h3 className="text-base text-gray-900 mb-1">{rentalItem.name}</h3>
                {rentalItem.capacity && (
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <Users className="size-4" />
                    {rentalItem.capacity} People
                  </p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 pb-4 border-b border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    ₹{rentalItem.price} × {formData.quantity} × {formData.rentalDays} {formData.rentalDays === 1 ? 'day' : 'days'}
                  </span>
                  <span className="text-gray-900">₹{(rentalItem.price * formData.quantity * formData.rentalDays).toLocaleString('en-IN')}</span>
                </div>

                {formData.deliveryOption === 'delivery' && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery Charges</span>
                    <span className="text-gray-900">₹{deliveryCharge}</span>
                  </div>
                )}

                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Security Deposit</span>
                  <span className="text-orange-600">₹{securityDeposit.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="mt-4 flex justify-between items-center">
                <span className="text-gray-900 font-medium">Total Amount</span>
                <span className="text-2xl text-[#2d5f3f]">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>

              <p className="mt-4 text-xs text-gray-500">
                * Security deposit of ₹{securityDeposit.toLocaleString('en-IN')} will be refunded after returning the {rentalType} in good condition.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
