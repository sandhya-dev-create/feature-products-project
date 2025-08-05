
let btns = document.querySelectorAll("button");
let images = document.querySelectorAll("img");


btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        
    const originalColor = btn.style.backgroundColor;

    const originalText = btn.textContent; 

        btn.style.backgroundColor = "green";
        btn.textContent = "Added To Cart"

        setTimeout(() => {
        btn.style.backgroundColor = originalColor;
        btn.textContent = originalText;
        
    }, 500);  

    }); 
    
});


