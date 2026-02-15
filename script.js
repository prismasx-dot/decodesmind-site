document.addEventListener('DOMContentLoaded', function () {

    // Initialize EmailJS
    if (typeof emailjs !== 'undefined') emailjs.init("b2IXNxTV0crn4sha-");

    // Check which page we are on
    const isBookingPage = document.body.classList.contains('booking-page');

    if (isBookingPage) {
        initBookingLogic();
    } else {
        initLandingAnimations();
    }

    /* --- LANDING PAGE LOGIC --- */
    function initLandingAnimations() {
        const reveals = document.querySelectorAll('.reveal');

        const revealOnScroll = () => {
            const windowHeight = window.innerHeight;
            const elementVisible = 150;

            reveals.forEach((reveal) => {
                const elementTop = reveal.getBoundingClientRect().top;
                if (elementTop < windowHeight - elementVisible) {
                    reveal.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll();
    }

    /* --- BOOKING PAGE LOGIC --- */
    function initBookingLogic() {
        const form = document.getElementById('bookingForm');
        const steps = document.querySelectorAll('.form-step');
        const progressFill = document.getElementById('progressFill');
        const successMessage = document.getElementById('successMessage');
        const questionTitle = document.getElementById('questionTitle');
        const bookingCard = document.querySelector('.booking-card');

        // Initialize Flatpickr (Modern Date Picker)
        flatpickr("#dateTimeInput", {
            enableTime: true,
            dateFormat: "Y-m-d H:i",
            minDate: "today",
            theme: "dark",
            disableMobile: "true" // Force the custom picker even on mobile
        });

        let currentStep = 0;
        const totalSteps = steps.length;

        // Make functions global so inline onclick="" works
        window.selectOption = function (fieldName, value) {
            // Set hidden input value
            const input = document.getElementById('input_' + fieldName);
            if (input) {
                input.value = value;
                console.log(`Selected ${fieldName}: ${value}`);
                // If the value is coming from the Other input, we don't auto-next here (user clicks next manually)
                // But for buttons we do.
                const otherContainer = document.getElementById('other_input_' + fieldName);
                if (otherContainer && !otherContainer.classList.contains('hidden')) {
                    // Check if value is not empty
                    if (!value.trim()) return;
                } else {
                    nextStep();
                }
            }
        };

        window.showOtherInput = function (fieldName) {
            const container = document.getElementById('other_input_' + fieldName);
            if (container) {
                container.classList.remove('hidden');
                // Hide the options grid to clean up UI
                container.previousElementSibling.classList.add('hidden');

                // Focus the input
                const input = container.querySelector('input');
                if (input) input.focus();
            }
        };

        window.nextStep = function () {
            if (currentStep < totalSteps - 1) {
                currentStep++;
                updateUI();
            }
        };

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Collect Data
            const formData = new FormData(form);
            const data = {};
            formData.forEach((value, key) => { data[key] = value; });
            console.log('Final Data:', data);

            // --- INTEGRATION POINTS ---

            // 1. EmailJS (Send Email)
            // Uncomment the lines below after adding your Service ID and Template ID
            // emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", data)
            //     .then(() => console.log('Email sent successfully!'))
            //     .catch((err) => console.error('Failed to send email:', err));

            // 2. Facebook Pixel (Track Lead)
            if (typeof fbq === 'function') {
                fbq('track', 'Lead', {
                    content_name: data.service,
                    value: 0.00,
                    currency: 'INR'
                });
                console.log('Facebook Pixel "Lead" event fired.');
            }

            // Change button text to "Sending..."
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = "Sending...";
            submitBtn.disabled = true;

            // Simulate Network Delay (1.5 seconds)
            setTimeout(() => {
                // --- INTEGRATION POINTS ---

                // 1. EmailJS (Send Email)
                const sendEmail = () => {
                    if (typeof emailjs !== 'undefined') {
                        // Construct detailed message for Admin
                        data.message = `
                            New Booking Request:
                            --------------------
                            Service: ${data.service}
                            Industry: ${data.industry}
                            Goal: ${data.goal}
                            Budget: ${data.budget}
                            Experience: ${data.experience}
                            Website: ${data.website || 'N/A'}
                            
                            Contact Details:
                            ----------------
                            Name: ${data.fullName}
                            Business: ${data.businessName}
                            Phone: ${data.phone}
                            Email: ${data.email}
                            Requested Time: ${data.appointmentTime}
                        `;

                        // Client Auto-Reply Params
                        const templateParamsClient = {
                            to_name: data.fullName,   // Custom variable (if you set it)
                            name: data.fullName,      // Default variable (just in case)
                            to_email: data.email,     // Custom variable for "To Email"
                            email: data.email,        // Default variable backup
                            message: "Thank you for booking with Decodesmind! We have received your request and will contact you shortly."
                        };

                        // Send BOTH emails
                        return Promise.allSettled([
                            emailjs.send("service_36wrz9u", "template_nfxgmst", data), // Admin: Contact Us
                            emailjs.send("service_36wrz9u", "template_vz3ok87", templateParamsClient)  // Client: Auto-Reply
                        ]);
                    }
                    return Promise.resolve(); // Resolves if EmailJS is not loaded
                };

                sendEmail()
                    .then((results) => {
                        // Check results
                        const adminEmailStatus = results[0];
                        const clientEmailStatus = results[1];

                        if (adminEmailStatus.status === 'fulfilled') {
                            console.log('Admin Email sent successfully!');
                        } else {
                            console.error('Admin Email Failed:', adminEmailStatus.reason);
                        }

                        if (clientEmailStatus && clientEmailStatus.status === 'fulfilled') {
                            console.log('Client Auto-Reply sent successfully!');
                        } else {
                            console.warn('Client Auto-Reply Failed (Might be template issue):', clientEmailStatus?.reason);
                        }

                        // If Admin email worked, we consider it a success for the user
                        if (adminEmailStatus.status === 'fulfilled') {
                            return true;
                        } else {
                            // SHOW EXACT ERROR TO USER
                            alert('Admin Email Failed: ' + JSON.stringify(adminEmailStatus.reason));
                            throw adminEmailStatus.reason;
                        }
                    })
                    .catch((err) => {
                        console.error('Critical Failure:', err);
                        // Alert is already shown above if Admin failed. 
                        // This catch might catch other JS errors.
                        if (!err.text) { // If it's not an EmailJS error (which has .text)
                            alert('System Error: ' + err.message);
                        }
                    })
                    .finally(() => {
                        // 2. Facebook Pixel (Track Lead)
                        if (typeof fbq === 'function') {
                            fbq('track', 'Lead', {
                                content_name: data.service,
                                value: 0.00,
                                currency: 'INR'
                            });
                        }

                        // ALWAYS Show Success Message (even if email fails)
                        form.classList.add('hidden');
                        questionTitle.classList.add('hidden');
                        progressFill.parentElement.classList.add('hidden');
                        successMessage.classList.remove('hidden');

                        // Reset button
                        submitBtn.innerText = originalText;
                        submitBtn.disabled = false;
                    });
            }, 1000);
        });

        function updateUI() {
            steps.forEach((step, index) => {
                if (index === currentStep) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });

            const progress = ((currentStep + 1) / totalSteps) * 100;
            progressFill.style.width = `${progress}%`;
        }

        updateUI();
    }
});
