const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))
$(document).ready(function () {
    $(".carousel-1").owlCarousel(
        {
            items: 5,
            nav: true,
            loop: true,
            navText: ['<i class="fa-solid fa-chevron-left bg-light py-4 px-3 ps-2 rounded-end text-center"></i>', '<i class="fa-solid fa-chevron-right bg-light py-4 px-3 ps-2 rounded-end text-center"></i>']
        }
    );
});
$(document).ready(function () {
    $(".carousel-2").owlCarousel({
        items: 3,
        nav: true,
        loop: true,
        margin: 15,
        navText: [
            '<i class="fa-solid fa-chevron-left bg-light py-4 px-3 ps-2 rounded-end text-center"></i>',
            '<i class="fa-solid fa-chevron-right bg-light py-4 px-3 ps-2 rounded-end text-center"></i>'
        ]
    });
});
window.addEventListener('scroll', (e) => {
    console.log('scrolling')
    console.log(e.target.documentElement.scrollTop)
    if (e.target.documentElement.scrollTop > 200) {
        let topBtn = document.getElementById('topBtn')
        topBtn.classList.remove('d-none')
    }
    else {
        topBtn.classList.add('d-none')
    }

})
let myForm = document.getElementById('myForm')
myForm.addEventListener('input', (e) => {
    console.log(e)
    if (e.target.id == "userName") nameValidation(e.target)
    else if (e.target.id == "userEmail") emailValidation(e.target)
    else if (e.target.id == "userSubject") nameValidation(e.target)

})


let nameValidation = (elemenet) => {
    let inputValue = elemenet.value.trim()
    console.log(inputValue.length)
    if (inputValue.length < 3) handleError(elemenet, "enter at least 3 characters")
    else handleError(elemenet)
}



let emailValidation = (input) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    console.log(emailRegex.test(input.value));
    (!emailRegex.test(input.value))
        ? handleError(input, 'please eneter a valid email')
        : handleError(input)
}

let handleError = (input, msg = "") => {
    input.nextElementSibling.innerText = msg
}

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('myForm');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        let name = document.getElementById('userName').value.trim();
        let email = document.getElementById('userEmail').value.trim();
        let subject = document.getElementById('userSubject').value.trim();
        let isValid = true;
        if (userName === '') {
            document.getElementById('nameError').style.display = 'block';
            isValid = false;
        } else if (!isValidEmail(name)) {
            document.getElementById('nameError').textContent = 'This field is required.';
            document.getElementById('nameError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('nameError').style.display = 'none';
        }
        if (userEmail === '') {
            document.getElementById('emailError').style.display = 'block';
            isValid = false;
        } else if (!isValidEmail(email)) {
            document.getElementById('emailError').textContent = 'This field is required.';
            document.getElementById('emailError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('emailError').style.display = 'none';
        }
        if (userSubject === '') {
            document.getElementById('subjectError').style.display = 'block';
            isValid = false;
        } else if (!isValidEmail(subject)) {
            document.getElementById('subjectError').textContent = 'This field is required.';
            document.getElementById('subjectError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('subjectError').style.display = 'none';
        }

    });
    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(userEmail).toLowerCase());
    }
});