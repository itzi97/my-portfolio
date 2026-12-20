// Runs before first paint: use the reader's saved theme, else follow their system setting.
(function () {
	var saved = null;
	try { saved = localStorage.getItem('theme'); } catch (e) {}
	document.documentElement.dataset.theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
	document.documentElement.classList.add('js');
})();
