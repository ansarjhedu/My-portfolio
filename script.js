let links=document.getElementsByClassName("links");
let contents=document.getElementsByClassName("contents");
console.log(links,contents)
function openTab(tabName){
    for (link of links) {
        link.classList.remove("active")
    }
    for (content of contents) {
        content.classList.remove("active-tab")
    }
   
    document.getElementById(tabName).classList.add("active-tab");
}
Array.from(document.querySelectorAll(".tab div")).forEach(e=>{
    e.addEventListener("click",()=>{
    e.classList.add("active");
    })
   })
document.getElementById("close").addEventListener("click",()=>{
    document.getElementById("nav").style.right="-100%";
})
document.getElementById("open").addEventListener("click",()=>{
    document.getElementById("nav").style.right="0%";
})