function clr(){
    document.getElementById("result").value="";
}

function clrlast(){

    var string = document.getElementById("result").value;
    string = string.substring(0, string.length-1);
    document.getElementById("result").value = string;
}

function display(val){
    document.getElementById("result").value+=val;
}
function equate(){
    let x = document.getElementById("result").value;
    let y = eval(x);
    document.getElementById("result").value = y;
}