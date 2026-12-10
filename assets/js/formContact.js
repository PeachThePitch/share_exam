const patterns = {
    nom: /^[\p{L}\p{M} '\u2019-]+$/u,
    sujet: /^[\p{L}\p{M}0-9 '\u2019.,/-]+$/u,
    email: /^[A-Za-z0-9_%+'-]+(?:\.[A-Za-z0-9_%+'-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/u,
    message: /^[\p{L}\p{M}0-9 '\u2019.,/-]+$/u,
};

document.querySelectorAll('[data-profile-validation]').forEach(form => {
    const fields = form.querySelectorAll('[data-validate]');
    const submitButton = form.querySelector('[type="submit"]');

    console.log(submitButton);

    if (!submitButton) return;

    function validateForm() {
        let formIsValid = true;

        fields.forEach(field => {
            const fieldName = field.dataset.validate;
            const pattern = patterns[fieldName];

            const existingError = field.nextElementSibling;

            if (existingError?.classList.contains('error-message')) {
                existingError.remove();
            }

            const isValid = pattern
                && field.value.trim() !== ''
                && pattern.test(field.value.trim());

            field.setAttribute('aria-invalid', String(!isValid));

            

            if (!isValid) {
                console.log('Ce composant n\'est pas valide : ' + fieldName)

                const errorMessage = document.createElement('span')
                errorMessage.textContent = 'Error ' + fieldName;
                errorMessage.classList.add('error-message');

                field.after(errorMessage);


                formIsValid = false;
            }
        });

        submitButton.disabled = !formIsValid;
        console.log('-------------------------------------------')
    }

    fields.forEach(field => {
        field.addEventListener('input', validateForm);
        field.addEventListener('change', validateForm);
    });

    validateForm();
});
