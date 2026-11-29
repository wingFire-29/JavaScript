//generating a random color 
const randomColor = function() {
    const hex = '0123456789ABCDEF';
    let color = '#'
    for (let i =0; i<6; i++){
        color += hex[Math.floor(Math.random() * 16)];
        
    }
    return color;
};
// console.log(randomColor());
let stopcolorChange;
const startChangingColor = function(){
    function changeBGcolor(){
        document.body.style.backgroundColor = randomColor();
    }
    if(!stopcolorChange){
        stopcolorChange = setInterval(changeBGcolor,1000)
    }
    // console.log('start changing');

};
const stopChangingColor = function(){
    clearInterval(stopcolorChange);
    stopcolorChange = null
    // console.log('stopped changing');
    
};



document.querySelector("#start").addEventListener('click',startChangingColor);
document.querySelector("#stop").addEventListener('click',stopChangingColor);
