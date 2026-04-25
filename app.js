// function btnClick(item){
//     console.log(item)
// }

var getInput = document.querySelector("#Inp");

function btnClick(item){
    getInput.value += item               // (+= sy ye item ki sari values ko daikhy ga)

}
function showResult(){
    getInput.value = eval(getInput.value)        
}

function clr(){
    getInput.value = getInput.value.slice(0,-1)

    // slice lagy ga q k slice array ka method b hai aur string ka b
}

function clrAll(){
    getInput.value = ""
}



