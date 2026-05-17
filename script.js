const bookingForm = document.querySelector(".booking-form");
const dateInput = bookingForm?.querySelector('input[type="date"]');
const note = bookingForm?.querySelector(".form-note");

if (dateInput) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  dateInput.min = `${yyyy}-${mm}-${dd}`;
}

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const name = data.get("name") || "您";
  const date = data.get("date");
  const guests = data.get("guests");

  note.textContent = `${name}，已收到 ${date} 的 ${guests} 位预订请求，我们会尽快电话确认。`;
  bookingForm.reset();
  if (dateInput) {
    const today = new Date();
    dateInput.min = today.toISOString().slice(0, 10);
  }
});
