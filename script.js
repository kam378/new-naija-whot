let compCard = document.querySelectorAll(".comp-card");
const alert_box = document.querySelector(".message-box");
const cards = [
	{
		id: 0,
		shape: "square",
		number: 1,
	},	{
		id: 1,
		shape: "square",
		number: 2,
	},	{
		id: 2,
		shape: "square",
		number: 3,
	},	{
		id: 3,
		shape: "square",
		number: 4,
	},	{
		id: 4,
		shape: "square",
		number: 5,
	},	{
		id: 5,
		shape: "square",
		number: 14,
	},	{
		id: 6,
		shape: "square",
		number: 7,
	},	{
		id: 7,
		shape: "square",
		number: 8,
	},	{
		id: 8,
		shape: "square",
		number: 9,
	},	{
		id: 9,
		shape: "square",
		number: 10,
	},	{
		id: 10,
		shape: "square",
		number: 11,
	},	{
		id: 11,
		shape: "square",
		number: 12,
	},	{
		id: 12,
		shape: "circle",
		number: 1,
	},	{
		id: 13,
		shape: "circle",
		number: 2,
	},	{
		id: 14,
		shape: "circle",
		number: 3,
	},	{
		id: 15,
		shape: "circle",
		number: 4,
	},	{
		id: 16,
		shape: "circle",
		number: 5,
	},	{
		id: 17,
		shape: "circle",
		number: 14,
	},	{
		id: 18,
		shape: "circle",
		number: 7,
	},	{
		id: 19,
		shape: "circle",
		number: 8,
	},	{
		id: 20,
		shape: "circle",
		number: 9,
	},	{
		id: 21,
		shape: "circle",
		number: 10,
	},	{
		id: 22,
		shape: "plus",
		number: 1,
	},	{
		id: 23,
		shape: "plus",
		number: 2,
	},	{
		id: 24,
		shape: "plus",
		number: 3,
	},	{
		id: 25,
		shape: "plus",
		number: 4,
	},	{
		id: 26,
		shape: "plus",
		number: 5,
	},	{
		id: 27,
		shape: "plus",
		number: 14,
	},	{
		id: 28,
		shape: "plus",
		number: 7,
	},	{
		id: 29,
		shape: "plus",
		number: 8,
	},	{
		id: 30,
		shape: "plus",
		number: 9,
	},	{
		id: 31,
		shape: "plus",
		number: 10,
	},	{
		id: 32,
		shape: "triangle",
		number: 1,
	},	{
		id: 33,
		shape: "triangle",
		number: 2,
	},	{
		id: 34,
		shape: "triangle",
		number: 3,
	},	{
		id: 35,
		shape: "triangle",
		number: 4,
	},	{
		id: 36,
		shape: "triangle",
		number: 5,
	},	{
		id: 37,
		shape: "triangle",
		number: 14,
	},	{
		id: 38,
		shape: "triangle",
		number: 7,
	},	{
		id: 39,
		shape: "triangle",
		number: 8,
	},	{
		id: 40,
		shape: "triangle",
		number: 9,
	},	{
		id: 41,
		shape: "triangle",
		number: 10,
	},	{
		id: 42,
		shape: "star",
		number: 1,
	},	{
		id: 43,
		shape: "star",
		number: 2,
	},	{
		id: 44,
		shape: "star",
		number: 3,
	},	{
		id: 45,
		shape: "star",
		number: 4,
	},	{
		id: 46,
		shape: "star",
		number: 5,
	},	{
		id: 47,
		shape: "star",
		number: 14,
	},	{
		id: 48,
		shape: "star",
		number: 7,
	},	{
		id: 49,
		shape: "star",
		number: 8,
	},	{
		id: 50,
		shape: "star",
		number: 9,
	},	{
		id: 51,
		shape: "star",
		number: 10,
	},
];
let playerCards = [];
let compCards = [];
let pool = [];
let market = [];
let playerCardsElements = document.querySelectorAll(".player-card");
const playerCardsContainer = document.querySelector(".player");
const compCardsContainer = document.querySelector(".comp");
let turn = true;
let computerTurnRunning = false;
let computerTimer = null;
let gameToken = 0;
let played = null;
let playedElement = document.querySelector(".pool");
let CompScore = 0;
let playerScore = 0;
let helpVisible = false;
const alert = (type, message) => {
	alert_box.classList.remove("error");
	alert_box.classList.remove("warning");
	alert_box.classList.remove("success");
	alert_box.classList.add(type);
	alert_box.textContent = message;
	alert_box.classList.remove("hide");
	alert_box.classList.add("show");
	setTimeout(() => {
		alert_box.classList.remove("show");
		alert_box.classList.add("hide");
	}, 2000);
}

const update_player_cards = () => {
	let innerHTML = "";
	playerCards.forEach(card => {
		let shape_html = `
			<div class="card player-card" id="${card["shape"]}-${card["number"]}">
				<div class="card-top">${card["number"]}</div>
				<div class="card-middle">
					<div class="${card["shape"]}"></div>
				</div>
				<div class="card-bottom">${card["number"]}</div>
			</div>
			`;
		innerHTML += shape_html;
	});
	playerCardsContainer.innerHTML = innerHTML;
}

const update_comp_cards = () => {
	let innerHTML = "";
	compCards.forEach(card => {
		let shape_html = `
			<div class="card back comp-card"></div>
			`;
		innerHTML += shape_html;
	});
	compCardsContainer.innerHTML = innerHTML;
}

const update_scores = () => {
	document.querySelector(".scores").innerHTML = `${CompScore} | ${playerScore}`;
}

const go_market = (cards, amount) => {
	if(market.length < 5){
		console.log("market is almost empty")
		let pool_copy = [...pool];

		pool_copy.splice(pool_copy.length - 1, 1);

		pool.splice(0, pool.length - 1);

		let copy = shuffle(pool_copy);

		for(let i = 0; i < copy.length; i++){
			market.push(copy[i]);
		}
		
	}
	for (let i = 0; i < amount; i++) {
		cards.push(market[0]);
		market.splice(0, 1);
	}
	update_html();
	if(cards == playerCards){
		playerCardsContainer.scrollBy({
			left: playerCardsContainer.scrollWidth - playerCardsContainer.clientWidth,
			behavior: "smooth"
		});
	}
	if(cards == compCards){
		compCardsContainer.scrollBy({
			left: compCardsContainer.scrollWidth - compCardsContainer.clientWidth,
			behavior: "smooth"
		});
	}
}

/*
const comp_play = () => {
	let playable = [];

	compCards.forEach(card => {
		if(card["number"] == pool[(pool.length - 1)]["number"] || card["shape"] == pool[(pool.length - 1)]["shape"]){
			playable.push(card);
		}
	});

	if(playable.length > 0){
		const random_index = Math.floor(Math.random() * (playable.length));
		let card = playable[random_index];

		for(let i = 0; i < compCards.length; i++){
			if (card["number"] == compCards[i]["number"] && card["shape"] == compCards[i]["shape"]){
				pool.push(compCards[i]);
				compCards.splice(i, 1);
				update_html();
				turn = true;
				break;
			}
		}
		if(compCards.length <= 0){
			alert("error", "You LOSE!!!")
			CompScore++
			localStorage.setItem("compScore", CompScore);
			setTimeout(() => {
				refresh();
				update_scores();
			}, 1000);
		}else if(compCards.length == 2){
			alert("warning", "Warning!!!")
		}else if(compCards.length == 1){
			alert("warning", "Last Card!!!")
		}
		if(card["number"] == "1"){
			turn = false;
			setTimeout(() => {
				comp_play();
				turn = true;
			}, 2000);
			update_html();
		}else if(card["number"] == "2"){
			turn = false;
			go_market(playerCards, 2)
			setTimeout(() => {
				comp_play();
				turn = true;
			}, 2000);
			update_html();
		}else if(card["number"] == "14"){
			turn = false;
			go_market(playerCards, 1)
			setTimeout(() => {
				comp_play();
				turn = true;
			}, 2000);
			update_html();
		}
	}else{
		go_market(compCards, 1);
	}
}

const handleCardClick = (elem) => {
	let card_number = elem.id.split("-")[1];
	let card_shape = elem.id.split("-")[0];

	let pool_number = pool[(pool.length - 1)]["number"];
	let pool_shape = pool[(pool.length - 1)]["shape"];

	if (turn) {
		if(card_number == pool_number || card_shape == pool_shape){
			for (let i = 0; i < playerCards.length; i++) {
				if(playerCards[i]["shape"] == card_shape && playerCards[i]["number"] == card_number){
					pool.push(playerCards[i]);
					playerCards.splice(i, 1);
					update_html();
					break;
				}
			}
			if(playerCards.length <= 0){
				alert("success", "You WIN!!!");
				playerScore++;
				localStorage.setItem("playerScore", playerScore);
				setTimeout(() => {
					refresh();
					update_scores();
				}, 1000);
			}
			if(card_number == "1"){
				turn = true;
			}else if(card_number == "2"){
				go_market(compCards, 2)
				turn = true;
			}else if(card_number == "14"){
				go_market(compCards, 1)
				turn = true;
			}
			else{
				turn = false;
				setTimeout(() => {
					comp_play();
					turn = true;
				}, 2000);
			}
		}else{
			alert("error", "Invalid Card")
		}
	}else{
		alert("error", "Not your turn yet")
	}
}

document.querySelector(".market").addEventListener("click", () => {
	if(turn){
		go_market(playerCards, 1);
		update_html();
		turn = false;
		setTimeout(() => {
			comp_play();
			turn = true;
		}, 2000);
	}else{
		alert("error", "Not yet your turn!!")
	}
});
*/

const finishComputerTurn = () => {
	computerTurnRunning = false;
	computerTimer = null;
	turn = true;
	update_html();
}

const scheduleComputerAction = (delay = 2000) => {
	const actionGameToken = gameToken;
	computerTimer = setTimeout(() => {
		if(actionGameToken !== gameToken){
			return;
		}

		if(!computerTurnRunning){
			return;
		}

		const poolCard = pool[pool.length - 1];
		const playable = compCards.filter(card =>
			card.number === poolCard.number || card.shape === poolCard.shape
		);

		if(playable.length === 0){
			go_market(compCards, 1);
			finishComputerTurn();
			return;
		}

		const card = playable[Math.floor(Math.random() * playable.length)];
		const cardIndex = compCards.findIndex(compCard =>
			compCard.shape === card.shape && compCard.number === card.number
		);

		pool.push(compCards[cardIndex]);
		compCards.splice(cardIndex, 1);
		update_html();

		if(compCards.length === 0){
			alert("error", "You LOSE!!!");
			CompScore++;
			localStorage.setItem("compScore", CompScore);
			computerTurnRunning = false;
			computerTimer = null;
			setTimeout(() => {
				refresh();
				update_scores();
			}, 1000);
			return;
		}

		if(compCards.length === 2){
			alert("warning", "Warning!!!");
		}else if(compCards.length === 1){
			alert("warning", "Last Card!!!");
		}

		if(card.number === 1){
			scheduleComputerAction();
		}else if(card.number === 2){
			go_market(playerCards, 2);
			scheduleComputerAction();
		}else if(card.number === 14){
			go_market(playerCards, 1);
			scheduleComputerAction();
		}else{
			finishComputerTurn();
		}
	}, delay);
}

const runComputerTurn = () => {
	if(computerTurnRunning){
		return;
	}

	computerTurnRunning = true;
	turn = false;
	scheduleComputerAction();
}

const handleCardClick = (elem) => {
	if(computerTurnRunning || !turn){
		alert("error", "Not your turn yet");
		return;
	}

	const [card_shape, cardNumber] = elem.id.split("-");
	const card_number = Number(cardNumber);
	const poolCard = pool[pool.length - 1];

	if(card_number !== poolCard.number && card_shape !== poolCard.shape){
		alert("error", "Invalid Card");
		return;
	}

	const cardIndex = playerCards.findIndex(card =>
		card.shape === card_shape && card.number === card_number
	);
	if(cardIndex === -1){
		return;
	}

	pool.push(playerCards[cardIndex]);
	playerCards.splice(cardIndex, 1);

	if(playerCards.length === 0){
		alert("success", "You WIN!!!");
		playerScore++;
		localStorage.setItem("playerScore", playerScore);
		update_html();
		setTimeout(() => {
			refresh();
			update_scores();
		}, 1000);
		return;
	}

	update_html();

	if(card_number === 1){
		turn = true;
	}else if(card_number === 2){
		go_market(compCards, 2);
		turn = true;
	}else if(card_number === 14){
		go_market(compCards, 1);
		turn = true;
	}else{
		runComputerTurn();
	}
}

document.querySelector(".market").addEventListener("click", () => {
	if(computerTurnRunning || !turn){
		alert("error", "Not yet your turn!!");
		return;
	}

	go_market(playerCards, 1);
	runComputerTurn();
});

const update_event_listeners = () => {
	playerCardsElements = document.querySelectorAll(".player-card");
	compCard = document.querySelectorAll(".comp-card");
	playerCardsElements.forEach(elem => {
		elem.addEventListener("click", () => {
			handleCardClick(elem);
		})
	});
	compCard.forEach(card => {
		card.addEventListener("click", () => {
			alert("error", "You can not play this card");
		});
	});
}

const update_pool = () => {
	let shape_html = `
			<div class="card" id="${pool[(pool.length - 1)]["shape"]}-${pool[(pool.length - 1)]["number"]}">
				<div class="card-top">${pool[(pool.length - 1)]["number"]}</div>
				<div class="card-middle">
					<div class="${pool[(pool.length - 1)]["shape"]}"></div>
				</div>
				<div class="card-bottom">${pool[(pool.length - 1)]["number"]}</div>
			</div>
	`
	document.querySelector(".pool").innerHTML = shape_html;
}

const update_html = () => {
	update_player_cards();
	update_comp_cards();
	update_pool();
	update_event_listeners();
}

const shuffle = (deck) => {
	let deck_copy = [...deck];
	
	for (let i = deck_copy.length - 1; i > 0; i--){
		const random_index = Math.floor(Math.random() * (i + 1));
		[deck_copy[i], deck_copy[random_index]] = [deck_copy[random_index], deck_copy[i]];
	}

	return deck_copy;
}

const share = () => {
	playerCards = [];
	compCards = [];
	pool = [];
	market = [];
	turn = true;
	computerTurnRunning = false;
	if(computerTimer !== null){
		clearTimeout(computerTimer);
		computerTimer = null;
	}

	let shuffled_deck = shuffle(cards);

	for(let i = 0; i < 10; i++){
		if (i % 2 == 0){
			playerCards.push(shuffled_deck[i]);
		}
		else{
			compCards.push(shuffled_deck[i]);
		}
	}

	pool.push(shuffled_deck[10]);
	for(let i = 11; i < 52; i++){
		market.push(shuffled_deck[i]);
	}

}

const showHelp = () => {
	if(helpVisible){
		document.querySelector(".help-bar").classList.add("help-bar-hide");
		document.querySelector(".help-bar").classList.remove("help-bar-show");
	}
	else{
		document.querySelector(".help-bar").classList.remove("help-bar-hide");
		document.querySelector(".help-bar").classList.add("help-bar-show");
	}
	helpVisible = !helpVisible;
}

const refresh = () => {
	alert("warning", "Setting Up...");
	const refreshToken = ++gameToken;
	if(computerTimer !== null){
		clearTimeout(computerTimer);
		computerTimer = null;
	}
	computerTurnRunning = false;
	setTimeout(() => {
		if(refreshToken !== gameToken){
			return;
		}
		share();
		CompScore = parseInt(localStorage.getItem("compScore")) || 0;
		playerScore = parseInt(localStorage.getItem("playerScore")) || 0;
		update_scores();
		alert("success", "Begin!! ctrl + H for help")
		update_html();
	}, 3000);
}

document.querySelector(".scroll-right").addEventListener("click", () => {
	playerCardsContainer.scrollBy({
		left: 200,
		behavior: "smooth"
	})
});

document.querySelector(".scroll-left").addEventListener("click", () => {
	playerCardsContainer.scrollBy({
		left: -200,
		behavior: "smooth"
	})
});

document.addEventListener("keydown", (e) => {
	if(e.ctrlKey && e.altKey && e.key === "r"){
		e.preventDefault();
		refresh()
	}
	if(e.ctrlKey && e.key == "h"){
		e.preventDefault();
		showHelp();
	}
});

// document.querySelector(".help-bar").addEventListener("click", () => {
// 	showHelp();
// });

document.querySelector(".rules-trigger").addEventListener("click", () => {
	document.querySelector(".rules").classList.remove("rules-hide");
	document.querySelectorAll(".help").forEach(elem => {
		elem.style.display = "none"
	})
})

refresh();