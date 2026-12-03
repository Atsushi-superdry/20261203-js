const currentHour = new Date().getHours();

const target = document.querySelector('.bg-time');
if (currentHour >= 5 && currentHour < 11) {
    target.classList.add("morning");
    target.querySelector("h2").textContent = "朝のDoro";
} else if (currentHour >= 11 && currentHour < 17) {
    target.classList.add("daytime");
    target.querySelector("h2").textContent = "昼のDoro";
} else {
    target.classList.add("night");
    target.querySelector("h2").textContent = "夜のDoro";
}