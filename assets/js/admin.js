/* Weio Site Check: disable the run button while the checks run. */
( function () {
	'use strict';
	var form = document.querySelector( '.weio-sc-run' );
	if ( ! form ) {
		return;
	}
	form.addEventListener( 'submit', function () {
		var button = form.querySelector( 'button[type="submit"]' );
		if ( button ) {
			button.disabled = true;
			button.textContent = button.getAttribute( 'data-running' ) || button.textContent;
		}
	} );
}() );
