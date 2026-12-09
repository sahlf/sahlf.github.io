/* Kontaktformular: erstellt eine E-Mail mit den Angaben (keine Daten an Dritte) */
(function () {
	function handler(e) {
		var form = e.target;
		if (!form || form.id !== 'sa-contact') return;
		e.preventDefault();
		var f = form.elements;
		var subject = 'Anfrage über sarahahlf.com: ' + (f.topic.value || 'Projekt');
		var lines = [
			'Name: ' + f.name.value,
			'E-Mail: ' + f.email.value,
			'Marke / Website: ' + (f.brand.value || '-'),
			'Thema: ' + f.topic.value,
			'',
			f.message.value
		];
		window.location.href = 'mailto:hello@sarahahlf.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
	}
	document.addEventListener('submit', handler, true);
})();
