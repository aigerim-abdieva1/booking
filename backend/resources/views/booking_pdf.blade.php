<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Booking #{{ $booking->id }}</title>
  <style>
    body { font-family: DejaVu Sans, sans-serif; }
    h2 { margin-bottom: 10px; }
    .row { margin: 6px 0; }
  </style>
</head>
<body>
  <h2>Booking Confirmation</h2>

  <div class="row"><b>ID:</b> {{ $booking->id }}</div>
  <div class="row"><b>Name:</b> {{ $booking->name }}</div>
  <div class="row"><b>Email:</b> {{ $booking->email }}</div>
  <div class="row"><b>From:</b> {{ $booking->date_from }}</div>
  <div class="row"><b>To:</b> {{ $booking->date_to }}</div>
  <div class="row"><b>Created:</b> {{ $booking->created_at }}</div>
</body>
</html>
