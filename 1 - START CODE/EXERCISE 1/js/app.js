let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

//  1- Move the item 3 to the second container
// YOUR CODE !!
container2.appendChild=(container1.children[2]);
//  2- Remove item 4
// YOUR CODE !!
container2.children[0].remove();

   
// 3- Create a new item 10 and add it to container 3
// YOUR CODE !!
const addNewitem=document.createElement("div");
addNewitem.textContent="10";
addNewitem.className=container3.children[0].className;
container3.appendChild(addNewitem);


//  4- Set all items located in a blue container to red
// YOUR CODE !!
for( let container of [container1,container3]){
    for(let item of container.children){
        item.style.color = "red";
    }
}

