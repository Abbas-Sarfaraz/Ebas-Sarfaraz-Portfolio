const loadmoreBtn = document.querySelector(".loadmore-btn");


loadmoreBtn.addEventListener("click", () =>{
    const specialCard = document.querySelector(".special-card");
    if(
        specialCard.style.display = "none"
    ){
        specialCard.style.display = "block"
        loadmoreBtn.style.display = "none"
    }
    else{
        specialCard.style.display = "none"
    }
        
    
});
