from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# ---------------- MODELS ----------------

class Doctor(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    speciality = db.Column(db.String(100))
    mode = db.Column(db.String(20))
    fee = db.Column(db.Float)

class Appointment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    patient_name = db.Column(db.String(100))
    doctor_id = db.Column(db.Integer)
    status = db.Column(db.String(20), default="Confirmed")

# ---------------- ROUTES ----------------

@app.route("/doctors", methods=["GET"])
def get_doctors():
    doctors = Doctor.query.all()
    return jsonify([
        {
            "id": d.id,
            "name": d.name,
            "speciality": d.speciality,
            "mode": d.mode,
            "fee": d.fee
        }
        for d in doctors
    ])

@app.route("/doctor", methods=["POST"])
def add_doctor():
    data = request.json
    doctor = Doctor(**data)
    db.session.add(doctor)
    db.session.commit()
    return jsonify({"message": "Doctor added"})

@app.route("/appointment", methods=["POST"])
def book_appointment():
    data = request.json
    appointment = Appointment(**data)
    db.session.add(appointment)
    db.session.commit()
    return jsonify({"message": "Appointment booked"})

@app.route("/appointment/<int:id>", methods=["PUT"])
def update_appointment(id):
    appointment = Appointment.query.get_or_404(id)
    data = request.json
    for key, value in data.items():
        if hasattr(appointment, key):
            setattr(appointment, key, value)
    db.session.commit()
    return jsonify({"message": "Appointment updated"})

@app.route("/appointment/<int:id>", methods=["DELETE"])
def delete_appointment(id):
    appointment = Appointment.query.get_or_404(id)
    db.session.delete(appointment)
    db.session.commit()
    return jsonify({"message": "Appointment deleted"})

@app.route("/appointments", methods=["GET"])
def get_appointments():
    appointments = Appointment.query.all()
    return jsonify([
        {
            "id": a.id,
            "patient_name": a.patient_name,
            "doctor_id": a.doctor_id,
            "status": a.status
        }
        for a in appointments
    ])

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
        # Seed some sample data if no doctors exist
        if Doctor.query.count() == 0:
            sample_doctors = [
                Doctor(name="Dr. Sarah Johnson", speciality="Cardiology", mode="Online", fee=1500),
                Doctor(name="Dr. Michael Chen", speciality="Dermatology", mode="In-person", fee=1200),
                Doctor(name="Dr. Emily Davis", speciality="Pediatrics", mode="Online", fee=1000),
                Doctor(name="Dr. Robert Wilson", speciality="Orthopedics", mode="In-person", fee=1800),
                Doctor(name="Dr. Lisa Brown", speciality="Gynecology", mode="Online", fee=1300),
                Doctor(name="Dr. James Miller", speciality="Neurology", mode="In-person", fee=2000),
            ]
            db.session.add_all(sample_doctors)
            db.session.commit()
    app.run(debug=True)