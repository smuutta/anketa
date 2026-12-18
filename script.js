const form = document.getElementById('anketaForm');
const errorBox = document.getElementById('errorBox');
const resultCard = document.getElementById('resultCard');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  errorBox.textContent = '';

  const fields = form.querySelectorAll('input, select, textarea');
  fields.forEach(field => field.classList.remove('input-error'));

  const fioEl = document.getElementById('fio');
  const birthdateEl = document.getElementById('birthdate');
  const emailEl = document.getElementById('email');
  const phoneEl = document.getElementById('phone');
  const schoolEl = document.getElementById('school');
  const gpaEl = document.getElementById('gpa');
  const directionEl = document.getElementById('direction');
  const studyFormEl = document.querySelector('input[name="studyForm"]:checked');
  const extraEl = document.getElementById('extra');

  const fio = fioEl.value.trim();
  const birthdate = birthdateEl.value;
  const email = emailEl.value.trim();
  const phone = phoneEl.value.trim();
  const school = schoolEl.value.trim();
  const gpa = parseFloat(gpaEl.value);
  const direction = directionEl.value;
  const studyForm = studyFormEl ? studyFormEl.value : '';
  const extra = extraEl.value.trim();

  const requiredFields = [fioEl, birthdateEl, emailEl, phoneEl, schoolEl, gpaEl, directionEl];
  let hasEmpty = false;

  requiredFields.forEach(el => {
    if (!el.value.trim()) {
      el.classList.add('input-error');
      hasEmpty = true;
    }
  });

  if (hasEmpty || !studyForm) {
    errorBox.textContent = 'Заполните все обязательные поля.';
    resultCard.style.display = 'none';
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    emailEl.classList.add('input-error');
    errorBox.textContent = 'Введите корректный email.';
    resultCard.style.display = 'none';
    return;
  }

  const phoneRegex = /^\+?\d[\d\s\-\(\)]{9,15}$/;
  if (!phoneRegex.test(phone)) {
    phoneEl.classList.add('input-error');
    errorBox.textContent = 'Введите корректный номер телефона (например, +79991234567).';
    resultCard.style.display = 'none';
    return;
  }

  if (isNaN(gpa) || gpa < 2 || gpa > 5) {
    gpaEl.classList.add('input-error');
    errorBox.textContent = 'Средний балл должен быть от 2 до 5.';
    resultCard.style.display = 'none';
    return;
  }

  const birthDateObj = new Date(birthdate);
  const today = new Date();
  const age = today.getFullYear() - birthDateObj.getFullYear();
  if (birthDateObj >= today || age < 14 || age > 90) {
    birthdateEl.classList.add('input-error');
    errorBox.textContent = 'Укажите корректную дату рождения (возраст от 14 лет).';
    resultCard.style.display = 'none';
    return;
  }

  resultCard.innerHTML = `
    <h2>Карточка абитуриента</h2>
    <p><strong>ФИО:</strong> ${fio}</p>
    <p><strong>Дата рождения:</strong> ${birthdate}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Телефон:</strong> ${phone}</p>
    <p><strong>Школа:</strong> ${school}</p>
    <p><strong>Средний балл:</strong> ${gpa}</p>
    <p><strong>Направление:</strong> <span class="direction-highlight">${direction}</span></p>
    <p><strong>Форма обучения:</strong> ${studyForm}</p>
    <p><strong>Дополнительно:</strong> ${extra ? extra : 'Не указано'}</p>
  `;
  resultCard.style.display = 'block';
  form.reset();
});