
const nalahHeader = document.getElementById("nalahHeader");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

window.addEventListener("scroll", () => {
    nalahHeader.classList.toggle("scrolled", window.scrollY > 40);
});

navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");

    const icon = navToggle.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("show");

        const icon = navToggle.querySelector("i");
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
    });
});
document.getElementById("nalahContactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const car = document.getElementById("contactCar").value.trim();
    const service = document.getElementById("contactService").value;
    const message = document.getElementById("contactMessage").value.trim();

    const whatsappMessage = `
مرحباً ورشة ناله المخلوطي لصيانة السيارات،

الاسم: ${name}
رقم الجوال: ${phone}
نوع السيارة: ${car || "غير محدد"}
الخدمة المطلوبة: ${service}

تفاصيل المشكلة:
${message}
    `;

    const whatsappURL = "https://wa.me/966533317483?text=" +
        encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");
});
document.getElementById("footerYear").textContent =
    new Date().getFullYear();