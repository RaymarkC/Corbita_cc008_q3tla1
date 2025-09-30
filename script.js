function validateAndSubmit(event) {
    event.preventDefault();

    const userConfirmed = confirm("Are you sure you want to submit the registration form?");
    
    if (!userConfirmed) {
        return false;
    }

    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorSpan = document.getElementById('passwordMatchError');
    const form = document.getElementById('registrationForm');

    if (password !== confirmPassword) {
        errorSpan.textContent = "Passwords do not match!";
        errorSpan.style.display = 'block';
        return false;
    } else {
        errorSpan.textContent = "";
        errorSpan.style.display = 'none';
    }

    const formData = new FormData(form);
    const data = {};
    
    for (const [key, value] of formData.entries()) {
        if (key !== 'password' && key !== 'confirmPassword') {
            data[key] = value;
        }
    }
    
    const middleName = data.middleName ? data.middleName + ' ' : '';
    data.fullName = `${data.firstName} ${middleName}${data.lastName}`.trim();
    
    data.emergencyContact = `${data.emergencyContactName} (${data.emergencyContactRel}) - ${data.emergencyContactNumber}`;

    try {
        localStorage.setItem('formData', JSON.stringify(data));
        
        window.location.href = 'output.html';
    } catch (e) {
        alert('Could not save data. Local storage might be full or unavailable.');
    }

    return true;
}


function displayData() {
    const container = document.getElementById('outputContainer');
    if (!container) return; 

    const storedData = localStorage.getItem('formData');

    if (!storedData) {
        container.innerHTML = '<p>No registration data found.</p>';
        return;
    }

    const data = JSON.parse(storedData);
    
    container.innerHTML = '<h2>Personal Information</h2>';

    function createRow(label, value) {
        const row = document.createElement('div');
        row.className = 'data-row';
        row.innerHTML = `<span class="data-label">${label}:</span> <span class="data-value">${value}</span>`;
        container.appendChild(row);
    }

    const fieldsToDisplay = [
        { key: 'fullName', label: 'Full Name' },
        { key: 'dob', label: 'Date of Birth' },
        { key: 'birthLocation', label: 'Birth Location' },
        { key: 'sexGender', label: 'Sex/Gender' },
        { key: 'civilStatus', label: 'Civil Status' },
        { key: 'nationality', label: 'Nationality' },
        { key: 'religion', label: 'Religion' },
        { key: 'contactNumber', label: 'Contact Number' },
        { key: 'email', label: 'Email Address' },
        { key: 'homeAddress', label: 'Home Address' },
    ];
    
    fieldsToDisplay.forEach(field => {
        if (data[field.key]) {
            createRow(field.label, data[field.key]);
        }
    });

    container.innerHTML += '<h2>Contact & Account Details</h2>';
    
    createRow('Emergency Contact Details', data.emergencyContact);
    createRow('Username', data.username);
}

window.onload = function() {
    if (window.location.pathname.includes('output.html')) {
        displayData();
    }
    
    const numberInputs = document.querySelectorAll('input[type="number"][maxlength]');
    numberInputs.forEach(input => {
        input.oninput = function () {
            if (this.value.length > this.maxLength) {
                this.value = this.value.slice(0, this.maxLength);
            }
        };
    });
};
