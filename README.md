# Bus Ticket Booking Application

A simple Flask-based bus ticket booking web app that lets users book bus seats, validate their details, and view recent bookings.

## Features

- Book a bus ticket with user details
- Validate name, email, phone number, route, travel date, and seat count
- Save bookings in an SQLite database
- View recent bookings on the home page
- Delete existing bookings
- Show a success page after booking

## Tech Stack

- Python
- Flask
- SQLite
- HTML/CSS/JavaScript

## Project Structure

```text
Bus_ticket_booking/
│
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── instance/
│   └── booking.db        # SQLite database file
├── static/
│   ├── style.css
│   ├── script.js
│   └── images/
├── templates/
│   ├── base.html
│   ├── index.html
│   ├── book.html
│   ├── success.html
│   └── requirements.txt
└── README.md
```

## Installation

1. Open the project folder.
2. Create and activate a virtual environment (optional but recommended):

```bash
python -m venv venv
venv\Scripts\activate
```

3. Install the required packages:

```bash
pip install -r requirements.txt
```

## Run the Application

Start the Flask app:

```bash
python app.py
```

Then open:

```text
http://127.0.0.1:5000/
```

## Usage

- Visit the home page to view recent bookings.
- Click the booking form to create a new reservation.
- Enter passenger details and travel information.
- Submit the form to save the booking.
- Delete old bookings from the homepage if needed.

## Notes

- The app uses SQLite and creates the database automatically when the server starts.
- A default secret key is used for development if `SECRET_KEY` is not set.

## License

This project is for educational/demo purposes.
