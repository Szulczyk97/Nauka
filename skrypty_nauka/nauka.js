window.addEventListener("load",()=>{
	let powrot = document.getElementById("powrot");
	let wielkosc = document.getElementById("wielkosc").value;

	window.addEventListener("scroll",()=>{
		let pojaw = window.pageYOffset;

		switch(wielkosc){
			case "1": if(pojaw >= 2900){powrot.style.display = "block";}else{powrot.style.display = "none";} break;
			case "2": if(pojaw >= 3800){powrot.style.display = "block";}else{powrot.style.display = "none";} break;
			case "3": if(pojaw >= 6200){powrot.style.display = "block";}else{powrot.style.display = "none";} break;
			case "4": if(pojaw >= 3050){powrot.style.display = "block";}else{powrot.style.display = "none";}
		}
	});

	powrot.addEventListener("click",()=>{
		window.scrollBy(0, -1*pageYOffset);
	});
});