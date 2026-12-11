document.querySelectorAll('[data-aula-actividad]').forEach(form => {
    const practice = form.closest('.aula-practica');
    const controls = form.querySelector('[data-aula-controles]');
    const feedback = form.querySelector('[data-aula-retroalimentacion]');
    const explanations = new Map(Array.from(
        practice.querySelectorAll('[data-aula-respuesta]'),
        explanation => [explanation.dataset.aulaRespuesta, explanation.textContent.trim()]
    ));

    controls.hidden = false;

    form.addEventListener('submit', event => {
        event.preventDefault();
        const answer = new FormData(form).get('respuesta');
        const explanation = explanations.get(answer);
        if (!explanation) return;
        feedback.dataset.resultado = answer === form.dataset.correcta ? 'correcta' : 'revisar';
        feedback.textContent = explanation;
    });

    function clearFeedback() {
        feedback.textContent = '';
        delete feedback.dataset.resultado;
    }

    form.addEventListener('change', clearFeedback);
    form.addEventListener('reset', () => {
        clearFeedback();
        form.querySelector('input[name="respuesta"]').focus();
    });
});
