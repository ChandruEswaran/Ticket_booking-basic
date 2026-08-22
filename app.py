import sqlite3
import logging
import re
import os
from datetime import date
from flask import Flask, render_template, request, flash, redirect, url_for

app = Flask(__name__, instance_relative_config=True)
app.secret_key = os.environ.get("SECRET_KEY", "dev-key")
app.config['DEBUG'] = True
DB_PATH = os.path.join(app.instance_path, "booking.db")

os.makedirs(app.instance_path, exist_ok=True)
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def init_db():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            bus_route TEXT NOT NULL,
            travel_date DATE NOT NULL,
            seats INTEGER NOT NULL CHECK (seats > 0),
            booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()
    logger.info("Database initialized.")

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def validate_email(email):
    return re.match(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$', email)

def validate_phone(phone):
    cleaned = re.sub(r'[^\d+]', '', phone)
    return re.match(r'^(\+?1)?[1-9]\d{9}$', cleaned)

@app.route('/delete/<int:booking_id>', methods=['POST'])
def delete_booking(booking_id):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('DELETE FROM bookings WHERE id = ?', (booking_id,))
    conn.commit()
    conn.close()
    flash("Booking deleted successfully!", "success")
    return redirect(url_for('index'))

@app.route('/')
def index():
    conn = get_db_connection()
    bookings = conn.execute(
        'SELECT * FROM bookings ORDER BY booking_date DESC LIMIT 5'
    ).fetchall()
    conn.close()
    return render_template('index.html', bookings=bookings)

@app.route('/book', methods=['GET', 'POST'])
def book():
    if request.method == 'POST':
        name = request.form['name'].strip()
        email = request.form['email'].strip()
        phone = request.form['phone'].strip()
        route = request.form['route'].strip()
        travel_date = request.form['travel_date']
        seats = request.form['seats']

        print(f"Email from form: {email}")

        errors = []
        if not name or len(name) < 2:
            errors.append("Name must be at least 2 characters.")
        if not validate_email(email):
            errors.append("Invalid email format.")
        if not validate_phone(phone):
            errors.append("Invalid phone number.")
        if not route:
            errors.append("Route is required.")
        try:
            travel_date_obj = date.fromisoformat(travel_date)
            if travel_date_obj < date.today():
                errors.append("Travel date must be in the future.")
        except ValueError:
            errors.append("Invalid travel date.")
        try:
            seats = int(seats)
            if seats <= 0:
                errors.append("Seats must be greater than 0.")
        except ValueError:
            errors.append("Seats must be a number.")

        if errors:
            for e in errors:
                flash(e, "error")
            return render_template("book.html")

        try:
            conn = get_db_connection()
            conn.execute(
                "INSERT INTO bookings (name, email, phone, bus_route, travel_date, seats) VALUES (?, ?, ?, ?, ?, ?)",
                (name, email, phone, route, travel_date, seats)
            )
            conn.commit()
            conn.close()
            # flash("Booking successful!", "success")
            return render_template("success.html",
                                   name=name,
                                   route=route,
                                   travel_date=travel_date,
                                   seats=seats,
                                   email=email)
        except Exception as e:
            logger.error(f"DB error: {e}")
            flash("Booking failed, please try again.", "error")
            return redirect(url_for("book"))

    return render_template("book.html")

if __name__ == "__main__":
    init_db()
    app.run(host="0.0.0.0", port=5000, debug=True)