    // Flight Database
    const flightSchedules = {
        roundtrip: [
            {
                route: 'Manila-Cebu',
                departFlights: [
                    { flightNo: '5J 560', time: '06:00 AM', price: 2500, seats: 45, duration: '1h 20m', fareType: 'Promo Fare', terminal: 'Terminal 3' },
                    { flightNo: '5J 562', time: '10:30 AM', price: 3200, seats: 30, duration: '1h 20m', fareType: '', terminal: 'Terminal 3' },
                    { flightNo: '5J 564', time: '03:45 PM', price: 2800, seats: 25, duration: '1h 20m', fareType: 'Promo Fare', terminal: 'Terminal 3' }
                ],
                returnFlights: [
                    { flightNo: '5J 561', time: '08:00 AM', price: 2600, seats: 40, duration: '1h 20m', fareType: 'Promo Fare', terminal: 'Terminal 2' },
                    { flightNo: '5J 563', time: '12:15 PM', price: 3100, seats: 35, duration: '1h 20m', fareType: '', terminal: 'Terminal 2' },
                    { flightNo: '5J 565', time: '05:30 PM', price: 2900, seats: 20, duration: '1h 20m', fareType: 'Promo Fare', terminal: 'Terminal 2' }
                ]
            },
            {
                route: 'Manila-Davao',
                departFlights: [
                    { flightNo: '5J 970', time: '07:15 AM', price: 3500, seats: 50, duration: '1h 50m', fareType: 'Promo Fare', terminal: 'Terminal 3' },
                    { flightNo: '5J 972', time: '11:00 AM', price: 4200, seats: 28, duration: '1h 50m', fareType: '', terminal: 'Terminal 3' },
                    { flightNo: '5J 974', time: '04:20 PM', price: 3800, seats: 32, duration: '1h 50m', fareType: 'Promo Fare', terminal: 'Terminal 3' }
                ],
                returnFlights: [
                    { flightNo: '5J 971', time: '09:00 AM', price: 3600, seats: 45, duration: '1h 50m', fareType: 'Promo Fare', terminal: 'Terminal 1' },
                    { flightNo: '5J 973', time: '01:30 PM', price: 4100, seats: 30, duration: '1h 50m', fareType: '', terminal: 'Terminal 1' },
                    { flightNo: '5J 975', time: '06:45 PM', price: 3900, seats: 25, duration: '1h 50m', fareType: 'Promo Fare', terminal: 'Terminal 1' }
                ]
            },
            {
                route: 'Cebu-Manila',
                departFlights: [
                    { flightNo: '5J 561', time: '08:00 AM', price: 2600, seats: 40, duration: '1h 20m', fareType: 'Promo Fare', terminal: 'Terminal 2' },
                    { flightNo: '5J 563', time: '12:15 PM', price: 3100, seats: 35, duration: '1h 20m', fareType: '', terminal: 'Terminal 2' },
                    { flightNo: '5J 565', time: '05:30 PM', price: 2900, seats: 20, duration: '1h 20m', fareType: 'Promo Fare', terminal: 'Terminal 2' }
                ],
                returnFlights: [
                    { flightNo: '5J 560', time: '06:00 AM', price: 2500, seats: 45, duration: '1h 20m', fareType: 'Promo Fare', terminal: 'Terminal 3' },
                    { flightNo: '5J 562', time: '10:30 AM', price: 3200, seats: 30, duration: '1h 20m', fareType: '', terminal: 'Terminal 3' },
                    { flightNo: '5J 564', time: '03:45 PM', price: 2800, seats: 25, duration: '1h 20m', fareType: 'Promo Fare', terminal: 'Terminal 3' }
                ]
            }
        ],
        oneway: [
            {
                route: 'Manila-Cebu',
                flights: [
                    { flightNo: '5J 560', time: '06:00 AM', price: 2500, seats: 45, duration: '1h 20m', fareType: 'Promo Fare', terminal: 'Terminal 3' },
                    { flightNo: '5J 562', time: '10:30 AM', price: 3200, seats: 30, duration: '1h 20m', fareType: '', terminal: 'Terminal 3' },
                    { flightNo: '5J 564', time: '03:45 PM', price: 2800, seats: 25, duration: '1h 20m', fareType: 'Promo Fare', terminal: 'Terminal 3' }
                ]
            },
            {
                route: 'Manila-Davao',
                flights: [
                    { flightNo: '5J 970', time: '07:15 AM', price: 3500, seats: 50, duration: '1h 50m', fareType: 'Promo Fare', terminal: 'Terminal 3' },
                    { flightNo: '5J 972', time: '11:00 AM', price: 4200, seats: 28, duration: '1h 50m', fareType: '', terminal: 'Terminal 3' },
                    { flightNo: '5J 974', time: '04:20 PM', price: 3800, seats: 32, duration: '1h 50m', fareType: 'Promo Fare', terminal: 'Terminal 3' }
                ]
            },
            {
                route: 'Cebu-Manila',
                flights: [
                    { flightNo: '5J 561', time: '08:00 AM', price: 2600, seats: 40, duration: '1h 20m', fareType: 'Promo Fare', terminal: 'Terminal 2' },
                    { flightNo: '5J 563', time: '12:15 PM', price: 3100, seats: 35, duration: '1h 20m', fareType: '', terminal: 'Terminal 2' },
                    { flightNo: '5J 565', time: '05:30 PM', price: 2900, seats: 20, duration: '1h 20m', fareType: 'Promo Fare', terminal: 'Terminal 2' }
                ]
            }
        ]
    };

    // Booking State
    let bookingState = {
        from: '',
        to: '',
        tripType: 'roundtrip',
        departDate: '',
        returnDate: '',
        passengers: 1,
        selectedDepartFlight: null,
        selectedReturnFlight: null,
        passengerDetails: []
    };

    // Initialize
    document.addEventListener('DOMContentLoaded', function() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('departDate').min = today;
        document.getElementById('returnDate').min = today;

        document.querySelectorAll('input[name="tripType"]').forEach(radio => {
            radio.addEventListener('change', function() {
                const returnDateGroup = document.getElementById('returnDateGroup');
                if (this.value === 'oneway') {
                    returnDateGroup.classList.add('hidden');
                } else {
                    returnDateGroup.classList.remove('hidden');
                }
                bookingState.tripType = this.value;
            });
        });

        document.getElementById('departDate').addEventListener('change', function() {
            document.getElementById('returnDate').min = this.value;
        });
    });

    function showBookingForm() {
        showSection('booking');
        enableTab('booking');
    }

    function showSection(sectionName) {
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById('section-' + sectionName).classList.add('active');

        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.getElementById('tab-' + sectionName).classList.add('active');
    }

    function enableTab(tabName) {
        document.getElementById('tab-' + tabName).disabled = false;
    }

    function searchFlights() {
        const from = document.getElementById('from').value;
        const to = document.getElementById('to').value;
        const departDate = document.getElementById('departDate').value;
        const returnDate = document.getElementById('returnDate').value;
        const passengers = parseInt(document.getElementById('passengers').value);
        const tripType = document.querySelector('input[name="tripType"]:checked').value;

        if (!from || !to || !departDate) {
            alert('Please fill in all required fields');
            return;
        }

        if (from === to) {
            alert('Origin and destination cannot be the same');
            return;
        }

        if (tripType === 'roundtrip' && !returnDate) {
            alert('Please select return date for round trip');
            return;
        }

        bookingState = {
            from,
            to,
            tripType,
            departDate,
            returnDate,
            passengers,
            selectedDepartFlight: null,
            selectedReturnFlight: null,
            passengerDetails: []
        };

        displayFlights();
        showSection('flight');
        enableTab('flight');
    }

    function displayFlights() {
        const route = `${bookingState.from}-${bookingState.to}`;
        const schedules = bookingState.tripType === 'roundtrip' 
            ? flightSchedules.roundtrip.find(s => s.route === route)
            : flightSchedules.oneway.find(s => s.route === route);

        const departContainer = document.getElementById('departFlightsContainer');
        const returnContainer = document.getElementById('returnFlightsContainer');

        if (!schedules) {
            departContainer.innerHTML = '<p style="color: #666;">No flights available for this route.</p>';
            returnContainer.classList.add('hidden');
            return;
        }

        departContainer.innerHTML = `
            <h2>Departure Flights - ${bookingState.departDate}</h2>
            ${(bookingState.tripType === 'roundtrip' ? schedules.departFlights : schedules.flights)
                .map(flight => createFlightCard(flight, 'depart')).join('')}
        `;

        if (bookingState.tripType === 'roundtrip') {
            returnContainer.classList.remove('hidden');
            returnContainer.innerHTML = `
                <h2>Return Flights - ${bookingState.returnDate}</h2>
                ${schedules.returnFlights.map(flight => createFlightCard(flight, 'return')).join('')}
            `;
        } else {
            returnContainer.classList.add('hidden');
        }
    }

    function createFlightCard(flight, type) {
        const isSelected = (type === 'depart' && bookingState.selectedDepartFlight?.flightNo === flight.flightNo) ||
                         (type === 'return' && bookingState.selectedReturnFlight?.flightNo === flight.flightNo);
        
        return `
            <div class="flight-card ${isSelected ? 'selected' : ''}" onclick="selectFlight('${type}', ${JSON.stringify(flight).replace(/"/g, '&quot;')})">
                <div class="flight-header">
                    <div class="flight-info">
                        <h4>${flight.flightNo}</h4>
                        <p>${flight.time}</p>
                        ${flight.fareType ? `<span class="badge">${flight.fareType}</span>` : ''}
                    </div>
                    <div class="flight-info">
                        <h4>Duration</h4>
                        <p>⏱️ ${flight.duration}</p>
                    </div>
                    <div class="flight-info">
                        <h4>Terminal</h4>
                        <p>${flight.terminal}</p>
                    </div>
                    <div class="flight-info">
                        <h4>Available Seats</h4>
                        <p>${flight.seats} seats</p>
                    </div>
                    <div class="flight-price">
                        <div class="price">₱${flight.price.toLocaleString()}</div>
                        <div class="per-person">per person</div>
                    </div>
                    <button class="btn-select ${isSelected ? 'selected' : ''}">
                        ${isSelected ? 'Selected' : 'Select'}
                    </button>
                </div>
            </div>
        `;
    }

    function selectFlight(type, flight) {
        if (type === 'depart') {
            bookingState.selectedDepartFlight = flight;
        } else {
            bookingState.selectedReturnFlight = flight;
        }
        displayFlights();
    }

    function proceedToPassenger() {
        if (!bookingState.selectedDepartFlight) {
            alert('Please select a departure flight');
            return;
        }

        if (bookingState.tripType === 'roundtrip' && !bookingState.selectedReturnFlight) {
            alert('Please select a return flight');
            return;
        }

        createPassengerForms();
        showSection('passenger');
    }

    function createPassengerForms() {
        const container = document.getElementById('passengerFormsContainer');
        let formsHTML = '';

        for (let i = 0; i < bookingState.passengers; i++) {
            formsHTML += `
                <div class="passenger-form">
                    <h3>Passenger ${i + 1}</h3>
                    <div class="form-row">
                        <div class="form-group">
                            <label>First Name *</label>
                            <input type="text" id="firstName${i}" class="required" placeholder="Enter first name">
                            <span class="error-msg" id="error-firstName${i}"></span>
                        </div>
                        <div class="form-group">
                            <label>Last Name *</label>
                            <input type="text" id="lastName${i}" class="required" placeholder="Enter last name">
                            <span class="error-msg" id="error-lastName${i}"></span>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Date of Birth *</label>
                            <input type="date" id="dob${i}" class="required" max="${new Date().toISOString().split('T')[0]}">
                            <span class="error-msg" id="error-dob${i}"></span>
                        </div>
                        <div class="form-group">
                            <label>Gender *</label>
                            <select id="gender${i}" class="required">
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                            <span class="error-msg" id="error-gender${i}"></span>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Email *</label>
                            <input type="email" id="email${i}" class="required" placeholder="example@email.com">
                            <span class="error-msg" id="error-email${i}"></span>
                        </div>
                        <div class="form-group">
                            <label>Phone Number *</label>
                            <input type="tel" id="phone${i}" class="required" placeholder="+63 912 345 6789">
                            <span class="error-msg" id="error-phone${i}"></span>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Passport Number *</label>
                        <input type="text" id="passport${i}" class="required" placeholder="Enter passport number">
                        <span class="error-msg" id="error-passport${i}"></span>
                    </div>
                </div>
            `;
        }

        container.innerHTML = formsHTML;
        enableTab('passenger');
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validatePhone(phone) {
        const re = /^[\d\s\+\-\(\)]+$/;
        return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
    }

    function validatePassport(passport) {
        return passport.trim().length >= 6;
    }

    function submitPassengerInfo() {
        let isValid = true;
        bookingState.passengerDetails = [];

        // Clear all previous error messages
        document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

        for (let i = 0; i < bookingState.passengers; i++) {
            const firstName = document.getElementById(`firstName${i}`).value.trim();
            const lastName = document.getElementById(`lastName${i}`).value.trim();
            const dob = document.getElementById(`dob${i}`).value;
            const gender = document.getElementById(`gender${i}`).value;
            const email = document.getElementById(`email${i}`).value.trim();
            const phone = document.getElementById(`phone${i}`).value.trim();
            const passport = document.getElementById(`passport${i}`).value.trim();

            // Validate First Name
            if (!firstName) {
                document.getElementById(`error-firstName${i}`).textContent = 'First name is required';
                isValid = false;
            } else if (firstName.length < 2) {
                document.getElementById(`error-firstName${i}`).textContent = 'First name must be at least 2 characters';
                isValid = false;
            }

            // Validate Last Name
            if (!lastName) {
                document.getElementById(`error-lastName${i}`).textContent = 'Last name is required';
                isValid = false;
            } else if (lastName.length < 2) {
                document.getElementById(`error-lastName${i}`).textContent = 'Last name must be at least 2 characters';
                isValid = false;
            }

            // Validate Date of Birth
            if (!dob) {
                document.getElementById(`error-dob${i}`).textContent = 'Date of birth is required';
                isValid = false;
            }

            // Validate Gender
            if (!gender) {
                document.getElementById(`error-gender${i}`).textContent = 'Gender is required';
                isValid = false;
            }

            // Validate Email
            if (!email) {
                document.getElementById(`error-email${i}`).textContent = 'Email is required';
                isValid = false;
            } else if (!validateEmail(email)) {
                document.getElementById(`error-email${i}`).textContent = 'Invalid email format';
                isValid = false;
            }

            // Validate Phone
            if (!phone) {
                document.getElementById(`error-phone${i}`).textContent = 'Phone number is required';
                isValid = false;
            } else if (!validatePhone(phone)) {
                document.getElementById(`error-phone${i}`).textContent = 'Invalid phone number (min 10 digits)';
                isValid = false;
            }

            // Validate Passport
            if (!passport) {
                document.getElementById(`error-passport${i}`).textContent = 'Passport number is required';
                isValid = false;
            } else if (!validatePassport(passport)) {
                document.getElementById(`error-passport${i}`).textContent = 'Passport must be at least 6 characters';
                isValid = false;
            }

            if (isValid) {
                bookingState.passengerDetails.push({
                    firstName,
                    lastName,
                    dob,
                    gender,
                    email,
                    phone,
                    passport
                });
            }
        }

        if (!isValid) {
            alert('Please correct the errors in the form');
            return;
        }

        displaySummary();
        showSection('summary');
        enableTab('summary');
    }

    function displaySummary() {
        // Flight Summary
        const flightSummary = document.getElementById('flightSummary');
        const departFlight = bookingState.selectedDepartFlight;
        const returnFlight = bookingState.selectedReturnFlight;

        let flightHTML = `
            <div class="summary-card">
                <h4>Departure Flight</h4>
                <p><strong>Route:</strong> ${bookingState.from} → ${bookingState.to}</p>
                <p><strong>Flight No:</strong> ${departFlight.flightNo}</p>
                <p><strong>Date:</strong> ${bookingState.departDate}</p>
                <p><strong>Time:</strong> ${departFlight.time}</p>
                <p><strong>Duration:</strong> ${departFlight.duration}</p>
                <p><strong>Terminal:</strong> ${departFlight.terminal}</p>
                <p><strong>Fare Type:</strong> ${departFlight.fareType || 'Regular Fare'}</p>
            </div>
        `;

        if (bookingState.tripType === 'roundtrip' && returnFlight) {
            flightHTML += `
                <div class="summary-card">
                    <h4>Return Flight</h4>
                    <p><strong>Route:</strong> ${bookingState.to} → ${bookingState.from}</p>
                    <p><strong>Flight No:</strong> ${returnFlight.flightNo}</p>
                    <p><strong>Date:</strong> ${bookingState.returnDate}</p>
                    <p><strong>Time:</strong> ${returnFlight.time}</p>
                    <p><strong>Duration:</strong> ${returnFlight.duration}</p>
                    <p><strong>Terminal:</strong> ${returnFlight.terminal}</p>
                    <p><strong>Fare Type:</strong> ${returnFlight.fareType || 'Regular Fare'}</p>
                </div>
            `;
        }

        flightSummary.innerHTML = flightHTML;

        // Passenger Summary
        const passengerSummary = document.getElementById('passengerSummary');
        let passengerHTML = `<p><strong>Number of Passengers:</strong> ${bookingState.passengers}</p>`;

        bookingState.passengerDetails.forEach((passenger, index) => {
            passengerHTML += `
                <div class="summary-card">
                    <h4>Passenger ${index + 1}</h4>
                    <p><strong>Name:</strong> ${passenger.firstName} ${passenger.lastName}</p>
                    <p><strong>Date of Birth:</strong> ${passenger.dob}</p>
                    <p><strong>Gender:</strong> ${passenger.gender}</p>
                    <p><strong>Email:</strong> ${passenger.email}</p>
                    <p><strong>Phone:</strong> ${passenger.phone}</p>
                    <p><strong>Passport:</strong> ${passenger.passport}</p>
                </div>
            `;
        });

        passengerSummary.innerHTML = passengerHTML;

        // Payment Summary
        const paymentSummary = document.getElementById('paymentSummary');
        const departTotal = departFlight.price * bookingState.passengers;
        const returnTotal = returnFlight ? returnFlight.price * bookingState.passengers : 0;
        const subtotal = departTotal + returnTotal;
        const taxes = subtotal * 0.12; // 12% tax
        const total = subtotal + taxes;

        let paymentHTML = `
            <div class="summary-card">
                <p><strong>Departure Flight:</strong> ₱${departFlight.price.toLocaleString()} × ${bookingState.passengers} = ₱${departTotal.toLocaleString()}</p>
        `;

        if (returnFlight) {
            paymentHTML += `<p><strong>Return Flight:</strong> ₱${returnFlight.price.toLocaleString()} × ${bookingState.passengers} = ₱${returnTotal.toLocaleString()}</p>`;
        }

        paymentHTML += `
                <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">
                <p><strong>Subtotal:</strong> ₱${subtotal.toLocaleString()}</p>
                <p><strong>Taxes & Fees (12%):</strong> ₱${taxes.toLocaleString()}</p>
                <hr style="margin: 15px 0; border: none; border-top: 2px solid #667eea;">
                <p style="font-size: 24px; color: #667eea;"><strong>Total Amount:</strong> ₱${total.toLocaleString()}</p>
            </div>
        `;

        paymentSummary.innerHTML = paymentHTML;
    }

    function bookNow() {
        // Show success modal
        document.getElementById('successModal').style.display = 'flex';
    }

    function resetBooking() {
        // Hide modal
        document.getElementById('successModal').style.display = 'none';
        
        // Reset booking state
        bookingState = {
            from: '',
            to: '',
            tripType: 'roundtrip',
            departDate: '',
            returnDate: '',
            passengers: 1,
            selectedDepartFlight: null,
            selectedReturnFlight: null,
            passengerDetails: []
        };

        // Reset form
        document.getElementById('from').value = '';
        document.getElementById('to').value = '';
        document.getElementById('departDate').value = '';
        document.getElementById('returnDate').value = '';
        document.getElementById('passengers').value = '1';
        document.querySelector('input[name="tripType"][value="roundtrip"]').checked = true;
        document.getElementById('returnDateGroup').classList.remove('hidden');

        // Disable tabs except home
        document.querySelectorAll('.nav-tab').forEach((tab, index) => {
            if (index > 0) {
                tab.disabled = true;
            }
        });

        // Show home section
        showSection('home');
    }