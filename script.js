// Professional JavaScript for Eduspark Event Management

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Function to handle event booking with enhanced UX
function bookEvent(eventName, price) {
    // Show loading animation
    showLoading();

    // Store event details in localStorage
    localStorage.setItem('selectedEvent', eventName);
    localStorage.setItem('eventPrice', price);

    // Simulate API call delay
    setTimeout(() => {
        hideLoading();
        // Redirect to booking page
        window.location.href = 'booking.html';
    }, 1000);
}

// Loading animation functions
function showLoading() {
    const loading = document.createElement('div');
    loading.className = 'loading-overlay';
    loading.innerHTML = `
        <div class="loading-spinner">
            <div class="loading"></div>
            <p>Processing your booking...</p>
        </div>
    `;
    document.body.appendChild(loading);
}

function hideLoading() {
    const loading = document.querySelector('.loading-overlay');
    if (loading) {
        loading.remove();
    }
}

// Enhanced login form submission with role-based authentication
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const role = document.getElementById('role').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Show loading
    showLoading();

    // Simulate authentication delay
    setTimeout(() => {
        hideLoading();

        // Simple validation (in a real app, this would be server-side)
        if (role === 'admin' && username === 'admin' && password === 'password') {
            showNotification('Login successful! Welcome back, Administrator.', 'success');
            setTimeout(() => {
                window.location.href = 'admin.html';
            }, 1500);
        } else if (role === 'customer' && username && password) {
            showNotification('Login successful! Welcome to Eduspark.', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showNotification('Invalid credentials. Please try again.', 'error');
        }
    }, 1500);
});

// Notification system
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    document.body.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Enhanced booking form submission
document.getElementById('bookingForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const event = localStorage.getItem('selectedEvent');
    const price = localStorage.getItem('eventPrice');

    if (!name || !email || !phone) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    // Show loading
    showLoading();

    // Simulate booking process
    setTimeout(() => {
        hideLoading();

        // Store booking details
        const booking = {
            id: Date.now(),
            name,
            email,
            phone,
            event,
            price: parseFloat(price),
            date: new Date().toLocaleDateString(),
            status: 'Confirmed'
        };

        let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        bookings.push(booking);
        localStorage.setItem('bookings', JSON.stringify(bookings));

        showNotification('Booking successful! You will receive a confirmation email shortly.', 'success');

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }, 2000);
});

// Enhanced admin dashboard with statistics
if (window.location.pathname.includes('admin.html')) {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const bookingsList = document.getElementById('bookingsList');
    const totalBookings = document.getElementById('totalBookings');
    const totalRevenue = document.getElementById('totalRevenue');

    // Update statistics
    totalBookings.textContent = bookings.length;
    const revenue = bookings.reduce((sum, booking) => sum + (booking.price || 0), 0);
    totalRevenue.textContent = `$${revenue.toFixed(2)}`;

    // Display bookings
    if (bookings.length === 0) {
        bookingsList.innerHTML = '<p class="no-bookings">No bookings yet. Start promoting your events!</p>';
    } else {
        bookings.forEach(booking => {
            const bookingDiv = document.createElement('div');
            bookingDiv.className = 'booking-item';
            bookingDiv.innerHTML = `
                <h4>${booking.event}</h4>
                <p><strong>Name:</strong> ${booking.name}</p>
                <p><strong>Email:</strong> ${booking.email}</p>
                <p><strong>Phone:</strong> ${booking.phone}</p>
                <p><strong>Price:</strong> $${booking.price}</p>
                <p><strong>Date:</strong> ${booking.date}</p>
                <p><strong>Status:</strong> <span class="status ${booking.status.toLowerCase()}">${booking.status}</span></p>
            `;
            bookingsList.appendChild(bookingDiv);
        });
    }
}

// Populate booking form with selected event
if (window.location.pathname.includes('booking.html')) {
    const event = localStorage.getItem('selectedEvent');
    const price = localStorage.getItem('eventPrice');
    if (event && price) {
        document.getElementById('eventName').textContent = event;
        document.getElementById('eventPrice').textContent = `$${price}`;
    }
}

// Add fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe all elements with fade-in-up class
document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
});

// Form validation enhancement
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone);
}

// Add real-time validation to forms
document.addEventListener('DOMContentLoaded', function() {
    const emailInputs = document.querySelectorAll('input[type="email"]');
    const phoneInputs = document.querySelectorAll('input[type="tel"]');

    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.classList.add('invalid');
                showNotification('Please enter a valid email address.', 'error');
            } else {
                this.classList.remove('invalid');
            }
        });
    });

    phoneInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validatePhone(this.value)) {
                this.classList.add('invalid');
                showNotification('Please enter a valid phone number.', 'error');
            } else {
                this.classList.remove('invalid');
            }
        });
    });

    // View Toggle Functionality
    const viewToggle = document.getElementById('viewToggle');
    if (viewToggle) {
        viewToggle.addEventListener('click', function() {
            document.body.classList.toggle('mobile-view');
            this.classList.toggle('mobile-view');
        });
    }
});
