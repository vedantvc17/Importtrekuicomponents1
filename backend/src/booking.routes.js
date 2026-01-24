import express from 'express';
import supabase from './supabase.js';

console.log('📦 booking.routes.js loaded');

const router = express.Router();

/**
 * POST /api/bookings
 */
router.post('/', async (req, res) => {
  try {
    const {
      bookingType,
      productName,
      travelDate,
      eventTime,
      leadCustomer,
      participants,
      quantity,
      baseAmount
    } = req.body;

    if (!bookingType || !productName || !travelDate || !leadCustomer) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const processingFee = Math.round(baseAmount * 0.10);
    const gstAmount = Math.round(baseAmount * 0.05);
    const totalAmount = baseAmount + processingFee + gstAmount;

    const { data, error } = await supabase
      .from('bookings')
      .insert([
        {
          booking_type: bookingType,
          product_name: productName,
          travel_date: travelDate,
          event_time: eventTime,

          lead_name: leadCustomer.fullName,
          lead_whatsapp: leadCustomer.whatsappNumber,
          lead_email: leadCustomer.email,

          participants,
          quantity,

          base_amount: baseAmount,
          processing_fee: processingFee,
          gst_amount: gstAmount,
          total_amount: totalAmount,

          status: 'PENDING'
        }
      ])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      message: 'Booking created successfully',
      booking: data
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: 'Failed to create booking',
      error: err.message
    });
  }
});

export default router;
