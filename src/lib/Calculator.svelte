<script>
	// Wir holen die Rechen-Funktion aus calc.js
	import { add } from './calc';

	// $state() macht die Variablen reaktiv:
	// Wenn sich der Wert ändert, zeigt die Seite automatisch den neuen Wert.
	let a = $state(0); // erste Zahl
	let b = $state(0); // zweite Zahl
	let result = $state(null); // Ergebnis, am Anfang noch leer

	// Diese Funktion läuft, wenn man auf den Button "calc" klickt
	function calc() {
		result = add(a, b);
	}
</script>

<!-- bind:value verbindet das Feld mit der Variable.
     Was der Benutzer eintippt, steht sofort in a oder b. -->
<label>
	Zahl 1
	<input type="number" bind:value={a} />
</label>

<label>
	Zahl 2
	<input type="number" bind:value={b} />
</label>

<!-- onclick ruft beim Klicken die Funktion calc() auf -->
<button onclick={calc}>calc</button>

<!-- Das Ergebnis zeigen wir erst, wenn schon gerechnet wurde -->
{#if result !== null}
	<p>Result: {result}</p>
{/if}
