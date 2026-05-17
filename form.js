function verify(f) {
  // перевірка прізвища
  if (f.lname.value.length == 0) {
    alert("Уведіть прізвище");
    f.lname.focus();
    return false;
  }
// /^\s*(\+38)?-?(057)-?\d{3}-?\d{2}-?\d{2}\s*$/
  // перевірка телефону
  if (!f.phone.value.match(/^(\+38)?\d{10}$/)) {
    alert("Уведіть правильний телефон");
    f.phone.focus();
    return false;
  }
  // якщо все ОК
  return true;
}
