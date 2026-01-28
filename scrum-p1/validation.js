// Form validation script
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const fileInput = document.getElementById('damage-file');
    const submitBtn = document.querySelector('.submit-btn');
    
    // Maximum file size: 50MB
    const MAX_FILE_SIZE = 50 * 1024 * 1024;
    
    // Custom file validation
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        
        if (file) {
            // Check file size
            if (file.size > MAX_FILE_SIZE) {
                fileInput.setCustomValidity('Bestand is te groot. Maximale grootte is 50MB.');
                showError(fileInput, 'Bestand is te groot. Maximale grootte is 50MB.');
            } else {
                fileInput.setCustomValidity('');
                clearError(fileInput);
            }
        }
    });
    
    // Real-time validation for all inputs
    const inputs = form.querySelectorAll('input[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateInput(input);
        });
        
        input.addEventListener('input', () => {
            if (input.value.length > 0) {
                validateInput(input);
            }
        });
    });
    
    // Form submission handling
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        inputs.forEach(input => {
            if (!validateInput(input)) {
                isValid = false;
            }
        });
        
        if (isValid) {
            // Verander alleen de tekst van de knop om de gebruiker feedback te geven
            submitBtn.textContent = 'Bezig met uploaden...';
            submitBtn.disabled = True;

            // WEG: De setTimeout, alert en form.reset()
            // Jouw andere script (supabase.js) handelt nu de rest af!
            
        } else {
            // Dit gedeelte laten we staan voor de gebruiksvriendelijkheid
            const firstError = form.querySelector('input:invalid');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
            // Zorg dat de submit NIET doorgaat als het niet valid is
            e.stopImmediatePropagation(); 
            e.preventDefault();
        }
    });
    
    function validateInput(input) {
        const errorMessage = input.parentElement.querySelector('.error-message');
        
        if (!input.validity.valid) {
            if (errorMessage) {
                errorMessage.style.display = 'block';
            }
            return false;
        } else {
            if (errorMessage) {
                errorMessage.style.display = 'none';
            }
            return true;
        }
    }
    
    function showError(input, message) {
        const errorMessage = input.parentElement.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.display = 'block';
        }
    }
    
    function clearError(input) {
        const errorMessage = input.parentElement.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.style.display = 'none';
        }
    }
});
