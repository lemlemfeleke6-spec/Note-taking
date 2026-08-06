let input=document.querySelector(".input-box");
let btn=document.getElementById("btn");
let note=document.getElementById("note");

function showInput(){
    note.innerHTML=localStorage.getItem("input");
}
showInput();
function updateStorage(){
    localStorage.setItem("input", note.innerHTML);
}
btn.addEventListener("click", ()=>{
    let inputBox=document.createElement("p");
    let img=document.createElement("img");
    inputBox.className="input-box";
    inputBox.setAttribute("contenteditable", "true");
    img.src="images/delete.png";
    note.appendChild(inputBox).appendChild(img);

})

note.addEventListener("click", function(e){
    if(e.target.tagName==="IMG"){
        e.target.parentElement.remove();
        updateStorage();
    }
    else if(e.target.tagName==="P"){
        input=document.querySelectorAll(".input-box");

        
        input.forEach(nt=>{
          nt.addEventListener("input", updateStorage);{
                updateStorage();
            }
        })
    }
})