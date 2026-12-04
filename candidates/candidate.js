const candidates = [
{
	Image:'pictures/ruto.jpg'
	Name: 'Willium Ruto',
},{
	Image:'pictures/sifuna.jpeg'
	Name: 'Edween Sifuna',
},{
	Image:'pictures/fred.jpg'
	Name: 'Fred Matiang'i',
},{
	Image:'pictures/matiang'i.png'
	Name: 'Kalonzo Musyoka',
	}
]

let candidatesHtml = '';

candidates.forEach((candidate)=>{
	candidatesHtml += `
	<div class="div-two-term">
				<div class="pre-view">
					<button class="ruto">
					<img src="${candidate.Image}" class="css-ruto"> 
					</button>
				</div>
				<div class="ruto-view">
					<p class="name">Name:${candidate.Name}</p>
					<div class="js-ruto-total total-size"></div>
					<button class="vote-button" onclick="addvotes('ruto')">Vote</button>
					<button class="change-button" onclick="addvotes('ruto2')">Change Vote</button>
				</div>
			</div>
	`
});
document.querySelector('.js-candidate-grid').innerHTML = candidatesHtml;






