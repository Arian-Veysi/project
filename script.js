const bookingForm = document.getElementById("bookingForm");
const appointmentsList = document.getElementById("appointmentsList");

let appointments = [];

try {
  appointments = JSON.parse(
    localStorage.getItem("appointments") || "[]"
  );
} catch {
  appointments = [];
}

function renderAppointments() {
  appointmentsList.replaceChildren();

  if (appointments.length === 0) {
    appointmentsList.textContent = "هنوز نوبتی ثبت نشده است.";
    return;
  }

  appointments.forEach((appointment) => {
    const item = document.createElement("div");
    item.className = "appointment-item";

    const details = [
      `نام: ${appointment.fullName}`,
      `پزشک: ${appointment.doctor}`,
      `تاریخ: ${appointment.date}`,
      `کد پیگیری: ${appointment.reference}`
    ];

    details.forEach((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      item.appendChild(paragraph);
    });

    appointmentsList.appendChild(item);
  });
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) return;

  const appointment = {
    fullName: document.getElementById("fullName").value.trim(),
    doctor: document.getElementById("doctor").value,
    date: document.getElementById("date").value,
    reference: `N-${Date.now().toString().slice(-8)}`
  };
  hgfjkklk

  appointments.unshift(appointment);
  localStorage.setItem("appointments", JSON.stringify(appointments));

  renderAppointments();
  bookingForm.reset();
});

renderAppointments();
