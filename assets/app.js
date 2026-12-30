// يجمع بيانات النموذج في رسالة واتساب جاهزة. لا يتم حفظ أي بيانات.
const WHATSAPP = "966561103099";
const form = document.getElementById("quote-form");

const fieldError = (input, message) => {
  input.setAttribute("aria-invalid", message ? "true" : "false");
  document.getElementById(input.id + "-err").textContent = message;
};
const required = {
  from: "اكتب الحي اللي بننقل منه",
  to: "اكتب الحي اللي بننقل إليه",
};

for (const id of Object.keys(required)) {
  const input = document.getElementById(id);
  input.addEventListener("input", () => input.value.trim() && fieldError(input, ""));
}

// أقرب تاريخ يمكن اختياره هو اليوم
const now = new Date();
document.getElementById("date").min = new Date(now - now.getTimezoneOffset() * 60000)
  .toISOString().slice(0, 10);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstBad = null;
  for (const [id, message] of Object.entries(required)) {
    const input = document.getElementById(id);
    const bad = !input.value.trim();
    fieldError(input, bad ? message : "");
    if (bad && !firstBad) firstBad = input;
  }
  if (firstBad) return firstBad.focus();

  const data = new FormData(form);
  const lines = [
    "السلام عليكم، أبغى سعر نقل عفش بالمدينة المنورة",
    `من حي: ${data.get("from").trim()}`,
    `إلى حي: ${data.get("to").trim()}`,
    `حجم العفش: ${data.get("size")}`,
    `الدور: ${data.get("floor")}`,
  ];
  if (data.get("date")) lines.push(`تاريخ النقل: ${data.get("date")}`);
  const extras = data.getAll("extra");
  if (extras.length) lines.push(`أحتاج: ${extras.join("، ")}`);

  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
  if (!window.open(url, "_blank")) location.href = url;
});
