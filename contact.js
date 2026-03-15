var sidenav=document.getElementById("sidenav");
var menuicon=document.getElementById("menuicon");
var closenav=document.getElementById("closenav");

closenav.addEventListener("click",function(){
    sidenav.style.right="-50%";
});
menuicon.addEventListener("click",function(){
    sidenav.style.right="0";

});
var submit=document.getElementById("sendmessage");

submit.addEventListener("click",function(){
    alert("Your message has been sent successfully");
});