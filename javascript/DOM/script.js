
// these are older versions to select element

// document.getElementById    --when we give #nav
// document.getElementsByClassName    --when we give .nav


//now a days querySelector and querySelectorAll are mostly used

// querySelector  - it selects the first occurence element    h1 , h1 , h1   it select first 
// querySelectorAll  - it selects the all occurence element    h1 , h1 , h1  all get selected in a array






let abcd=document.querySelector("h1");
console.log(abcd);


//text updation or changing can be done by 

//innertext , textContent      --> Both are same similar   (textcontent mostly used anns is faster)
// innerHTML                    --> you can provide html through it   // changes the html 

let abcd1=document.querySelector("h2");
abcd1.innerText="it will change the text in output and browser"
// abcd1.innerHTML="<i>hey</i>"
console.log(abcd1);




// to change attributes we use       element.setAttribute(name, value);


// to set attribute we use    element.setAttribute(name, value);
// to get attribute we use   --> element.getattribute(name);

let img1 =document.querySelector("img");
img1.setAttribute("src" , "https://i.pinimg.com/736x/2d/95/e5/2d95e5886fc4c65a6778b5fee94a7d59.jpg")


console.log(img1.getAttribute("src"))







//activity
//device selected one text changes

let dev = document.querySelector(".device")
let select = document.querySelector("select")

select.addEventListener("change", function(dat){
    dev.textContent=`${dat.target.value} selected`;
})