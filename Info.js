// وظيفة الصفحة : اخذ معلومات المستخدم وتخزينها داخل التذاكر + تفعيل تسجيل الدخول

document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector("form");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // منع الانتقال قبل الحفظ

    let bookingData = JSON.parse(sessionStorage.getItem("currentBooking")) || {};

    const firstName = document.getElementById("fname").value.trim();
    const lastName = document.getElementById("lname").value.trim();
    const phone = document.getElementById("number").value.trim();
    const email = document.getElementById("email").value.trim();
    const birthday = document.getElementById("birthday").value;

    bookingData.visitorName = `${firstName} ${lastName}`;
    bookingData.phone = phone;
    bookingData.email = email;
    bookingData.birthday = birthday;

    sessionStorage.setItem("currentBooking", JSON.stringify(bookingData));

    localStorage.setItem("isLoggedIn", "true");

   
    window.location.href = "Project(Home).html";
  });
});
