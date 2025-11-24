async function advice() {
	document.querySelector(".new").style.pointerEvents = "none";
	let request = await fetch("https://api.adviceslip.com/advice");
	let data = await request.json();

	let a = data.slip;
	document.querySelector(".no").textContent = "Advice #" + a.id;
	document.querySelector(".text").textContent = a.advice;
	document.querySelector(".new").style.pointerEvents = "auto";
}

advice();

document.querySelector(".new").addEventListener("click", advice);
