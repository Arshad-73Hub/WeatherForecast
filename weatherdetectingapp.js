let a1=document.querySelector('.a4');
let a2=document.querySelector('.s1');
let a3=document.querySelector('.q2');
let a4=document.querySelector('.m1');
let a5=document.querySelector('.m2');
let a6=document.querySelector('.a1');
let a7=document.querySelector('.a18');
let a8=document.querySelector('.z10');
let a9=document.querySelector('.z11');
let a10=document.querySelector('.z12');
let a11=document.querySelector('.z13');
let a12=document.querySelector('.h1');
let a13=document.querySelector('.h12');
let a14=document.querySelector('.q3');
let currenttab=a1;
fetching();
async function fetching()
{
  let response= await  fetch(`http://api.weatherapi.com/v1/current.json?key=2307da9c577649cc8cc91733232509&q=Sitapur&aqi=no`);
  let data=await response.json();
  render(data);
}
a13.addEventListener('click',function(event)
{
    event.preventDefault();
    let city1=a14.value;
    search(city1);
        async function search(cityname)
    {
        let city=cityname;
        let response= await fetch(`http://api.weatherapi.com/v1/current.json?key=2307da9c577649cc8cc91733232509&q=${city}&aqi=no`);
        let data=await response.json();
        render(data);
    }
})
a1.addEventListener('click',function(){
    a1.classList.add('active');
    a2.classList.remove('active');
    a5.style.scale="0";
    if(currenttab!=a1)
    {
        fetching();
async function fetching()
{
    a3.style.scale="1";
    let response= await  fetch(`http://api.weatherapi.com/v1/current.json?key=2307da9c577649cc8cc91733232509&q=Sitapur&aqi=no`);
    let data=await response.json();
    a3.style.scale="0";
    render(data);
}
    }
    currenttab=a1;
})
function render(data)
{
    a4.style.scale="1";
    a7.innerText=data?.current?.temp_c+`Celcius`;
    a8.innerText=data?.current?.wind_mph+`m/s`;
    a9.innerText=data?.current?.humidity+`%`;
    a10.innerText=data?.current?.cloud+`%`;
    a11.innerText=data?.location?.name;
    console.log(data?.location?.name);
    a12.src="//cdn.weatherapi.com/weather/64x64/day/113.png";
}
a2.addEventListener('click',function()
{
    a2.classList.add('active');
    a1.classList.remove('active');
    a4.style.scale="0";
    a5.style.scale="1";
    currenttab=a2;
})