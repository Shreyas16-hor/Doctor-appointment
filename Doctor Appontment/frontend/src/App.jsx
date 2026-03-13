import { useEffect, useState } from "react";

function App() {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [editPatientName, setEditPatientName] = useState("");
  const [editDoctorId, setEditDoctorId] = useState("");

  const fetchDoctors = async () => {
    const res = await fetch("http://127.0.0.1:5000/doctors");
    const data = await res.json();
    setDoctors(data);
  };

  const fetchAppointments = async () => {
    const res = await fetch("http://127.0.0.1:5000/appointments");
    const data = await res.json();
    setAppointments(data);
  };

  const bookAppointment = async () => {
    await fetch("http://127.0.0.1:5000/appointment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patient_name: patientName,
        doctor_id: doctorId,
      }),
    });

    fetchAppointments();
    setPatientName("");
    setDoctorId("");
  };

  const startEditAppointment = (appointment) => {
    setEditingAppointment(appointment);
    setEditPatientName(appointment.patient_name);
    setEditDoctorId(appointment.doctor_id);
  };

  const cancelEdit = () => {
    setEditingAppointment(null);
    setEditPatientName("");
    setEditDoctorId("");
  };

  const updateAppointment = async () => {
    await fetch(`http://127.0.0.1:5000/appointment/${editingAppointment.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patient_name: editPatientName,
        doctor_id: editDoctorId,
      }),
    });

    fetchAppointments();
    cancelEdit();
  };

  const deleteAppointment = async (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      await fetch(`http://127.0.0.1:5000/appointment/${id}`, {
        method: "DELETE",
      });

      fetchAppointments();
    }
  };

  useEffect(() => {
    fetchDoctors();
    fetchAppointments();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200 to-purple-300 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-green-200 to-blue-300 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-pink-200 to-indigo-300 rounded-full opacity-10 blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 shadow-xl relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-3 mr-4 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white drop-shadow-lg">Doctor Appointment System</h1>
                <p className="text-blue-100 text-sm">Your Health, Our Priority</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-full px-4 py-2">
                <span className="text-white text-sm font-medium">🏥 Healthcare Portal</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Available Doctors */}
        <section className="mb-12 relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Meet Our Expert Doctors</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Choose from our qualified healthcare professionals for personalized medical care</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doc, index) => {
              const colors = [
                'from-blue-500 to-cyan-500',
                'from-purple-500 to-pink-500',
                'from-green-500 to-teal-500',
                'from-orange-500 to-red-500',
                'from-indigo-500 to-purple-500',
                'from-pink-500 to-rose-500'
              ];
              const bgColors = [
                'bg-blue-50 border-blue-200',
                'bg-purple-50 border-purple-200',
                'bg-green-50 border-green-200',
                'bg-orange-50 border-orange-200',
                'bg-indigo-50 border-indigo-200',
                'bg-pink-50 border-pink-200'
              ];
              const colorIndex = index % colors.length;
              return (
                <div key={doc.id} className={`${bgColors[colorIndex]} border-2 rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden group`}>
                  {/* Card Background Pattern */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white to-transparent opacity-20 rounded-full -mr-10 -mt-10"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-white to-transparent opacity-30 rounded-full -ml-8 -mb-8"></div>

                  <div className="flex items-center mb-4 relative z-10">
                    <div className={`bg-gradient-to-br ${colors[colorIndex]} rounded-full p-3 mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-gray-800 transition-colors">{doc.name}</h3>
                      <p className="text-gray-600 font-medium">{doc.speciality}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center relative z-10">
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold shadow-md ${
                      doc.mode === 'Online'
                        ? 'bg-gradient-to-r from-green-400 to-green-500 text-white'
                        : 'bg-gradient-to-r from-blue-400 to-blue-500 text-white'
                    }`}>
                      {doc.mode === 'Online' ? '🖥️ Online' : '🏥 In-Person'}
                    </span>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-gray-900">₹{doc.fee}</span>
                      <p className="text-xs text-gray-500">per consultation</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Book Appointment */}
        <section className="mb-12 relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Book Your Appointment</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Schedule a consultation with your preferred doctor at your convenience</p>
          </div>
          <div className="bg-gradient-to-br from-white via-blue-50 to-purple-50 rounded-2xl shadow-xl p-8 border border-gray-100 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-200 to-purple-300 rounded-full opacity-20 -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-green-200 to-blue-300 rounded-full opacity-20 -ml-12 -mb-12"></div>

            <div className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <span className="bg-blue-100 text-blue-600 rounded-full p-1 mr-2">👤</span>
                    Patient Name
                  </label>
                  <input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all duration-200 bg-white shadow-sm"
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <span className="bg-purple-100 text-purple-600 rounded-full p-1 mr-2">👨‍⚕️</span>
                    Select Doctor
                  </label>
                  <select
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all duration-200 bg-white shadow-sm"
                  >
                    <option value="">Choose your doctor</option>
                    {doctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} - {doc.speciality} ({doc.mode})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-8 text-center">
                <button
                  onClick={bookAppointment}
                  disabled={!patientName || !doctorId}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white font-bold rounded-xl hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <span className="flex items-center justify-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Book Appointment
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Appointments */}
        <section className="relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Appointments</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Manage your scheduled consultations and appointments</p>
          </div>

          {/* Edit Modal */}
          {editingAppointment && (
            <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="bg-gradient-to-br from-white via-blue-50 to-purple-50 rounded-2xl shadow-2xl p-8 w-full max-w-md mx-4 border border-gray-200 relative overflow-hidden">
                {/* Modal Decorative Elements */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-200 to-purple-300 rounded-full opacity-20 -mr-10 -mt-10"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-green-200 to-blue-300 rounded-full opacity-20 -ml-8 -mb-8"></div>

                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                    <span className="bg-blue-100 text-blue-600 rounded-full p-2 mr-3">✏️</span>
                    Edit Appointment
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                        <span className="bg-blue-100 text-blue-600 rounded-full p-1 mr-2">👤</span>
                        Patient Name
                      </label>
                      <input
                        type="text"
                        value={editPatientName}
                        onChange={(e) => setEditPatientName(e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all duration-200 bg-white shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                        <span className="bg-purple-100 text-purple-600 rounded-full p-1 mr-2">👨‍⚕️</span>
                        Select Doctor
                      </label>
                      <select
                        value={editDoctorId}
                        onChange={(e) => setEditDoctorId(e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all duration-200 bg-white shadow-sm"
                      >
                        <option value="">Choose a doctor</option>
                        {doctors.map((doc) => (
                          <option key={doc.id} value={doc.id}>
                            {doc.name} - {doc.speciality}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="flex space-x-4 mt-8">
                    <button
                      onClick={updateAppointment}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl hover:from-green-600 hover:to-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      <span className="flex items-center justify-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Update
                      </span>
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-gray-400 to-gray-500 text-white font-bold rounded-xl hover:from-gray-500 hover:to-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-300 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      <span className="flex items-center justify-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        Cancel
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-gradient-to-br from-white via-gray-50 to-blue-50 rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            {appointments.length === 0 ? (
              <div className="p-12 text-center">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No appointments yet</h3>
                <p className="text-gray-500">Book your first appointment above to get started!</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {appointments.map((a, index) => {
                  const doctor = doctors.find(d => d.id === a.doctor_id);
                  const bgColors = ['bg-white', 'bg-blue-50', 'bg-purple-50', 'bg-green-50'];
                  const bgColor = bgColors[index % bgColors.length];
                  return (
                    <div key={a.id} className={`${bgColor} p-6 hover:shadow-md transition-all duration-200 group`}>
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-full p-2 mr-3">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900">{a.patient_name}</h3>
                          </div>
                          <p className="text-gray-600 ml-11">
                            {doctor ? `${doctor.name} - ${doctor.speciality}` : `Doctor ID: ${a.doctor_id}`}
                          </p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <span className={`px-4 py-2 rounded-full text-sm font-bold shadow-md ${
                            a.status === 'Confirmed'
                              ? 'bg-gradient-to-r from-green-400 to-green-500 text-white'
                              : 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                          }`}>
                            {a.status === 'Confirmed' ? '✅ Confirmed' : '⏳ Pending'}
                          </span>
                          <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <button
                              onClick={() => startEditAppointment(a)}
                              className="p-3 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-all duration-200 transform hover:scale-110 shadow-md"
                              title="Edit appointment"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => deleteAppointment(a.id)}
                              className="p-3 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-all duration-200 transform hover:scale-110 shadow-md"
                              title="Delete appointment"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;