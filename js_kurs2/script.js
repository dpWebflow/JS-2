// alert('fajl se ucitao');

function validacija() {

	let input = document.querySelector('#email');
	let value = input.value;
// provera da li value (string) sadrzi @ i .
	if(value.includes('@') && value.includes('.')) {

		let pozicijaAT = value.indexOf('@');  // uzimamo poziciju @
		let pozicijaTacka = value.indexOf('.');  // uzimamo poziciju .

		// uzima vrednost izmedju pozicija. i ne ukljucuje poslednju poziciju
		let izmedjuTacka = value.substring(pozicijaAT + 1, pozicijaTacka);
		console.log(izmedjuTacka.length);
	 
		// provera da li imzedju . i @ imamo vise od 0 karaktera
		if(izmedjuTacka.length > 0) {
			

			let preAT = value.substring(0, pozicijaAT);

			// provera da li pre @ imamo vise od 2 karaktera
			if (preAT.length > 2) {
				let posleTacka = value.substring(pozicijaTacka + 1, value.length);

				// prove da li posle tacke imamo vise od jednog karaktera
				if(posleTacka.length > 1) {
					console.log('mail je validan');
				} else {
					console.log('mail nije validan');
				}
			} else {
				console.log('mail nije validan');
			}

		} else {
			console.log('mail nije validan');
		}

	} else {
		console.log('mail nije validan');
	}


//	console.log(value);
}