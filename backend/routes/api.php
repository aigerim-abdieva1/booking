<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\Booking;
use Barryvdh\DomPDF\Facade\Pdf;

Route::post('/bookings', function (Request $request) {
    $data = $request->validate([
        'name' => ['required','string','max:255'],
        'email' => ['required','email','max:255'],
        'from' => ['required'],
        'to' => ['required'],
    ]);

    $booking = Booking::create([
        'name' => $data['name'],
        'email' => $data['email'],
        'date_from' => $data['from'],
        'date_to' => $data['to'],
    ]);

    return response()->json([
        'status' => 'success',
        'booking' => $booking,
    ], 201);
});

Route::get('/bookings/{id}/pdf', function ($id) {
    $booking = Booking::findOrFail($id);
    $pdf = Pdf::loadView('booking_pdf', ['booking' => $booking]);
    return $pdf->download("booking-{$booking->id}.pdf");
});

Route::get('/test', function () {
    return response()->json(['ok' => true]);
});
