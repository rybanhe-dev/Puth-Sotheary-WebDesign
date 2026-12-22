const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
 
  // 1 - Random color for card
  const card=document.createElement("div");
  card.className="card";
  card.style.background=randomColor();


   
   
  // 2 - Set card text
  const cardtext = document.createElement("p");
  cardtext.textContent = "hello";
  card.appendChild(cardtext);
  
  // 3 - Set card footer
  const footer=document.createElement("div");
  footer.className = "card-footer";
  const btnRemove = document.createElement("button");
  btnRemove.textContent = "Remove Card";
  footer.appendChild(btnRemove);
  card.appendChild(footer);
   

  //  4 - Manage footer button
    btnRemove.addEventListener("click", function () {
    card.remove();
  });


  // 5 - Add card to containers
  const container = document.querySelector(".container");
  container.appendChild(card);
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);