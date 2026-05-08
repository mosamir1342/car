
document.addEventListener('DOMContentLoaded', () => {

    // ===============================
    // NAV ACTIVE LINK
    // ===============================
    const navLinks = document.querySelectorAll('nav ul li a');
    const currentPage = window.location.pathname.split('/').pop();

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.style.color = '#e63946';
            link.style.borderBottom = '2px solid #e63946';
        }
    });

    // ===============================
    // EXPLORE BUTTON
    // ===============================
    const exploreBtn = document.querySelector('.btn-explore');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            window.location.href = 'cars.html';
        });
    }

    // ===============================
    // BOOKING FORM VALIDATION + STORAGE
    // ===============================
    const bookingForm = document.querySelector('.booking-form');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const inputs = bookingForm.querySelectorAll('input');
            const checkbox = document.querySelector('#agree');

            let valid = true;

            inputs.forEach(input => {
                if (input.type !== 'checkbox' && input.value.trim() === '') {
                    valid = false;
                }
            });

            if (!checkbox.checked) {
                valid = false;
            }

            if (!valid) {
                alert('يرجى ملء جميع الحقول والموافقة على الشروط');
                return;
            }

            const data = {
                name: inputs[0].value,
                car: inputs[1].value,
                model: inputs[2].value
            };

            localStorage.setItem('booking', JSON.stringify(data));

            alert('تم الحجز بنجاح!');
            bookingForm.reset();
        });
    }

    // ===============================
    // CONTACT FORM VALIDATION + STORAGE
    // ===============================
    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelectorAll('input')[1].value;

            if (name === '' || email === '' || message.length < 10) {
                alert('يرجى إدخال بيانات صحيحة');
                return;
            }

            const data = { name, email, message };

            localStorage.setItem('contact', JSON.stringify(data));

            alert('تم إرسال الرسالة بنجاح!');
            contactForm.reset();
        });
    }

    // ===============================
    // FAQ ACCORDION
    // ===============================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });

    // ===============================
    // CAR SEARCH FILTER
    // ===============================
    const search = document.getElementById('search');
    const cars = document.querySelectorAll('.car-card');

    if (search) {
        search.addEventListener('input', function () {
            const value = this.value.toLowerCase();

            cars.forEach(car => {
                const title = car.querySelector('h3').innerText.toLowerCase();

                if (title.includes(value)) {
                    car.style.display = 'block';
                } else {
                    car.style.display = 'none';
                }
            });
        });
    }

});