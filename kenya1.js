let votes = JSON.parse(localStorage.getItem('votes1')) ||{
	Rvotes: 0,
	Svotes: 0,
	Fvotes: 0,
	Kvotes: 0
};
	


	 
function addvotes(move) {
	if (move === 'ruto'){
	
		
		paymentdiv(); 
	//votes.Rvotes+=1;

	} 
	else if(move ==='ruto2') {
	votes.Rvotes--;
	}
	else if(move === 'sifuna1') {
		
	votes.Svotes --;	
	}
	else if(move === 'sifuna') {
		votes.Svotes ++;
	}
	else if(move === 'fred'){
		votes.Fvotes +=1;
	}
	else if(move === 'fred1'){
		votes.Fvotes --;
	}
	else if(move === 'kalonzo'){
		votes.Kvotes +=1;
	}
	else if(move === 'kalonzo1'){
		votes.Kvotes --;
	}
	
	localStorage.setItem('votes1', JSON.stringify(votes));
	updateVotes();
}

function updateVotes(){
	
	const rutoTotal = document.querySelector('.js-ruto-total');
		rutoTotal.innerHTML = `${votes.Rvotes}`;

	const sifunaTotal = document.querySelector('.js-sifuna-total');
	sifunaTotal.innerHTML = `${votes.Svotes}`;

	const fredTotal = document.querySelector('.js-fred-total');
	fredTotal.innerHTML = `${votes.Fvotes}`;

	const kalonzoTotal = document.querySelector('.js-kalonzo-total');
		kalonzoTotal.innerHTML = `${votes.Kvotes}`;
}
window.onload = updateVotes;

 
function paymentdiv(){
	const input = `<section class="header">
			<div class="amount-text">Enter Amount: Min Ksh 10 Bob</div>
			<div class="number-text"> Enter Safaricom phone number</div>
			<div class="input-div">
			<input class="js-number-input number-input" placeholder="+254">
			</div>
			<div class="button2">
			<button class="js-ok-button ok-button">OK</button>
			<button class="js-cansel-button cansel-button">
			<a href="TWO TERMS VS ONE TERM.html" class="cansel-link">Cansel</a>
			
			</button>
			</div>
			</section`
			
document.querySelector('.js-pay').innerHTML = input;
}






function errorMessage() {
		document.querySelector('.js-sorry-div').innerHTML = `
		<div class="error">
		<div class="sorry-message"> SORRY YOU CAN ONLY VOTE ONCE</DIV>
		<div class="sorry-message"> OR</DIV>
		<div class="sorry-message js-error-change-button">CHANGE YOUR VOTE</DIV>
		</div>
		`
};



const phoneNumber = [];
const matchingNumber='';
document.querySelector('.js-ok-button').addEventListener('click', ()=>{
	const inputHtml = document.querySelector('.js-number-input').value;
	for( let i = 0; i <= honeNumber.length; i ++){
		const loop = honeNumber[i];
		matchingNumber += loop;
	}
	if(inputHtml === matchingNumber){
			errorMessage();
			return;
		}else{
		 phoneNumber.push(inputHtml);	
		}
});


document.querySelector('.js-error-change-button').addEventListener('click', () => {
	console.log('good');
});




console.log('good')














