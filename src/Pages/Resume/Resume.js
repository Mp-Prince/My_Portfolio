export default function Resume({ Mode = 'dark', text = 'light' }) {
	return (
		<main className={`resume-page ${Mode} text-${text}`}>
			<div className="container resume-container">
				<header className="resume-header">
					<p className="eyebrow">DOCUMENTS</p>
					<h1>My Resume</h1>
					<p>View, edit, print, or save a copy of my resume.</p>
				</header>

				<div className="resume-toolbar">
					<span>MAHEBOOB PASHA / RESUME</span>
					<a className="resume-download" href="/Maheboob_Pasha_Resume.html" download="Maheboob_Pasha_Resume.html">Download HTML Resume</a>
				</div>

				<iframe
					className="resume-document"
					src="/Maheboob_Pasha_Resume.html"
					title="Maheboob Pasha Resume"
				/>
			</div>
		</main>
	)
}
