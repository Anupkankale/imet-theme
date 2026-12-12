/**
 * Phone country codes: every country and territory, told apart by name.
 *
 * Several countries share a dial code (+1 for the USA, Canada and the Caribbean, +44 for the UK and the Channel
 * Islands…), so the open list shows each by name: "🇨🇦 Canada (+1)". The closed field shows only the flag and the code,
 * "🇨🇦 +1", so it stays narrow and the number box keeps its width. Works on every select with
 * autocomplete="tel-country-code" (Contact Form 7 and the IMET Core forms). An option's full label comes from its
 * data-full attribute, or its text; without JavaScript the list simply shows the labels as written.
 */
const SELECTOR = 'select[autocomplete="tel-country-code"]';

/**
 * The short label: the flag (the first word) and the dial code.
 *
 * @param {string} text Full label, e.g. "🇨🇦 Canada (+1)".
 * @return {string} Short label, e.g. "🇨🇦 +1".
 */
const shorten = (text) => {
	const flag = text.trim().split(/\s+/)[0] || '';
	const code = (text.match(/\+\d+/) || [''])[0];
	return code && flag !== code ? `${flag} ${code}` : text;
};

const setup = (select) => {
	const options = [...select.options].map((option) => {
		const full = option.dataset.full || option.text;
		return { option, full, short: shorten(full) };
	});
	let open = false;

	const collapse = () => {
		open = false;
		options.forEach(({ option, short }) => (option.text = short));
		select.style.width = '';
	};

	// Before the list opens: keep the field's width, then show the names.
	const expand = () => {
		if (open) {
			return;
		}
		open = true;
		if (select.offsetWidth) {
			select.style.width = `${select.offsetWidth}px`;
		}
		options.forEach(({ option, full }) => (option.text = full));
	};

	collapse();
	select.addEventListener('mousedown', expand);
	select.addEventListener('focus', expand);
	select.addEventListener('keydown', expand);
	select.addEventListener('change', collapse);
	select.addEventListener('blur', collapse);
};

// The IMET Core popups print late in the footer: wait for the whole page.
const init = () => document.querySelectorAll(SELECTOR).forEach(setup);
if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', init);
} else {
	init();
}
