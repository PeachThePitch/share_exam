const patterns = {
    nom: /^[\p{L}\p{M} '\u2019-]+$/u,
    prenom: /^[\p{L}\p{M} '\u2019-]+$/u,
    adresse: /^[\p{L}\p{M}0-9 '\u2019.,/-]+$/u,
    ville: /^[\p{L}\p{M} '\u2019-]+$/u,
    codePostal: /^[0-9]{5}$/
};

document.querySelectorAll('[data-profile-validation]').forEach(form => {
    const fields = form.querySelectorAll('[data-validate]');
    const submitButton = form.querySelector('[type="submit"]');

    if (!submitButton) return;

    function validateForm() {
        let formIsValid = true;

        fields.forEach(field => {
            const fieldName = field.dataset.validate;
            const pattern = patterns[fieldName];

            const isValid = pattern
                && field.value.trim() !== ''
                && pattern.test(field.value.trim());

            field.setAttribute('aria-invalid', String(!isValid));

            if (!isValid) {
                formIsValid = false;
            }
        });

        submitButton.disabled = !formIsValid;
    }

    fields.forEach(field => {
        field.addEventListener('input', validateForm);
        field.addEventListener('change', validateForm);
    });

    validateForm();
});
