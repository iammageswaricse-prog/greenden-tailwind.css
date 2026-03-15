var sidenav=document.getElementById("sidenav");
var menuicon=document.getElementById("menuicon");
var closenav=document.getElementById("closenav");

closenav.addEventListener("click",function(){
    sidenav.style.right="-50%";
});
menuicon.addEventListener("click",function(){
    sidenav.style.right="0";

});
var search=document.getElementById("inputtext");
var productgrid=document.getElementById("product-container");
var products=productgrid.querySelectorAll("div");
search.addEventListener("keyup",function(){
    var enteredvalue=event.target.value.toUpperCase();
    for(var i=0; i<products.length; i++){
        var productname=products[i].querySelector("h1").textContent.toUpperCase();
        if(productname.indexOf(enteredvalue)!==-1){
            products[i].style.display="block";
        }

        
                else{ 
                    products[i].style.display="none";
                }
            }
        });