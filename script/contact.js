    const contactForm = document.querySelector('form');
    
   
    contactForm.addEventListener('submit', function(event) {
        
        event.preventDefault(); 
        
        
        const firstName = document.querySelector('input[name="first-name"]').value.trim();
        const email = document.querySelector('input[name="email"]').value.trim();
        const message = document.querySelector('input[name="messages"]').value.trim();
        
        
        let errorMessage = "";

        if (firstName === "") {
            errorMessage += "- First Name is required.\n";
        }

        
        if (email === "") {
            errorMessage += "- Email is required.\n";
        } else if (!validateEmail(email)) {
            errorMessage += "- Please enter a valid email address.\n";
        }

        if (message === "") {
            errorMessage += "- Message cannot be empty.\n";
        }

        
        if (errorMessage !== "") {
            alert("Please fix the following errors:\n" + errorMessage);
        } else {
            
            alert("Thank you, " + firstName + "! Your message has been sent successfully.");
            contactForm.reset(); 
        }
    });

   
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }