// HTML-ээс хэрэгтэй элементүүдээ авна
const form = document.getElementById("register-form");
const successMessage = document.getElementById("success");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");

// Талбар бүрийн дүрэм: isValid нь true бол зөв, false бол алдаатай
const rules = [
  {
    input: nameInput,
    message: "Нэрээ оруулна уу",
    // trim() нь хоёр талын хоосон зайг арилгана
    isValid: (value) => value.trim() !== ""
  },
  {
    input: emailInput,
    message: "Имэйл хаяг буруу байна",
    // тэмдэгт + @ + тэмдэгт + . + тэмдэгт
    isValid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  },
  {
    input: phoneInput,
    message: "Утасны дугаар 8 оронтой байх ёстой",
    // \d{8} = яг 8 ширхэг тоо
    isValid: (value) => /^\d{8}$/.test(value)
  },
  {
    input: passwordInput,
    message: "Нууц үг 8+ тэмдэгт, тоо агуулсан байх ёстой",
    isValid: (value) => value.length >= 8 && /\d/.test(value)
  },
  {
    input: confirmInput,
    message: "Нууц үг таарахгүй байна",
    isValid: (value) => value !== "" && value === passwordInput.value
  }
];

// Алдааг талбарын доор харуулах эсвэл арилгах
function showError(input, message) {
  // Алдааны <p>-ийн id нь "талбарын id" + "-error"
  document.getElementById(input.id + "-error").textContent = message;
  input.classList.toggle("invalid", message !== "");
}

// Нэг талбарыг шалгаад үр дүнг буцаана
function validateField(rule) {
  const valid = rule.isValid(rule.input.value);
  showError(rule.input, valid ? "" : rule.message);
  return valid;
}

// "Бүртгүүлэх" товч дарахад
form.addEventListener("submit", (event) => {
  event.preventDefault(); // хуудас дахин ачаалагдахаас сэргийлнэ

  // Эхлээд БҮХ талбарыг шалгана, дараа нь бүгд зөв эсэхийг харна
  const results = rules.map(validateField);
  const allValid = results.every((result) => result);

  successMessage.hidden = !allValid;

  if (allValid) {
    form.reset(); // талбаруудыг цэвэрлэнэ
  }
});

// Хэрэглэгч засаж эхлэхэд тухайн талбарын алдааг арилгана
rules.forEach((rule) => {
  rule.input.addEventListener("input", () => {
    showError(rule.input, "");
    successMessage.hidden = true;
  });
});
// Утасны талбарт зөвхөн тоо бичигдэнэ, хамгийн ихдээ 8 орон
phoneInput.addEventListener("input", () => {
  phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 8);
});

// Талбараас гарахад шалгана (имэйл буруу бол шууд мэдэгдэнэ)
rules.forEach((rule) => {
  rule.input.addEventListener("blur", () => {
    if (rule.input.value !== "") validateField(rule);
  });
});
