function makeBigger() {
	document.getElementById("textInput").style.fontSize = "24pt";
}

function changeStyle() {
	const text = document.getElementById("textInput");
	if (document.getElementById("fancy").checked) {
		text.style.fontWeight = "bold";
		text.style.color = "blue";
		text.style.textDecoration = "underline";
	} else {
		text.style.fontWeight = "normal";
		text.style.color = "black";
		text.style.textDecoration = "none";
	}
}

function moo() {
	const text = document.getElementById("textInput");
	const sentences = text.value.toUpperCase().split(".");
	for (let i = 0; i < sentences.length - 1; i++) {
		sentences[i] = sentences[i].replace(/(\S+)(\s*)$/, "$1-Moo$2");
	}
	text.value = sentences.join(".");
}