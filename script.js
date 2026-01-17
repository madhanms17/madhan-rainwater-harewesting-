const btn = document.getElementById('btn');

btn.addEventListener('click', function() {
    alert('button is clicked !');
});

let count=0;
function incress(){
    count ++;
    document.querySelector('#count').innerText=count;
}
function decress(){
    count --;
    document.querySelector('#count').innerText=count;
}

function changebg(){
    let r= Math.trunc(Math.random()*256);
    let g= Math.trunc(Math.random()*256);
    let b= Math.trunc(Math.random()*256);
    const body = document.querySelector('body');
    body.style.cssText = 'background-color: rgb(${r} ${g} ${b})';

    const h2= document.querySelector('h2');
    h2.innerHTML= 'RGB : (${r} ${g} ${b})';
}

let node = document.getElementById('node');
let body_bg = document.querySelector('body');

let premode = 'light';

mode.addEventListener('click',() =>{
if(premode == 'light') {
    premodee = 'dark';
    body_bg.classList.add('dark');
    body_bg.classList.remove('light');
}else {
    premode = 'light';
    body_bg.classList.add('light');
    body_bg.classList.remove('dark');
}
});