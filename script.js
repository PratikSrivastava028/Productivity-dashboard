function openFeatures() {
  let selElem = document.querySelectorAll(".elem");
  let fullElem = document.querySelectorAll(".fullElem");
  let fullElemBackBtn = document.querySelectorAll(".fullElem .back");

  selElem.forEach(function (elem) {
    elem.addEventListener("click", function () {
      fullElem[(elem.id)].style.display = "block"; //fullElem here = h2
    });
  });

  fullElemBackBtn.forEach(function (back) {
    back.addEventListener("click", function () {
      fullElem[back.id].style.display = "none"; //fullElem here = h2 + btn
    });
  });
}


function todoList() {
  let form = document.querySelector(".form");
  let addTaskBtn = document.querySelector(".formBtn");
  let formInp = document.querySelector(".addTask .form input");
  let textareaInp = document.querySelector(".addTask .form #textarea");

  var currentTask = [];

  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask")); //JSON.parse(...) Loads those saved tasks back into the array
  } else {
    console.log("Task is Empty.");
  }

  function renderTask() {
    let allTask = document.querySelector(".allTask");
    let sum = "";

    currentTask.forEach(function (elem, idx) {
      //Yahaan elem array ka har ek item represent karta hai.
      sum += `<div class="task1">
          <h3>${elem.task}</h3>
        <button id=${idx}>Mark as completed</button>
      </div>`;
    });

    allTask.innerHTML = sum;

    localStorage.setItem("currentTask", JSON.stringify(currentTask));

    document.querySelectorAll(".task1 button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.idx, 1);
        renderTask();
      });
    });
  }
  renderTask();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    currentTask.push({
      task: formInp.value,
      details: textareaInp.value,
    });
    renderTask();
  });
}
todoList();

function dailyPlanner(){
 
  var prevData = JSON.parse(localStorage.getItem('prevData')) || {};

var wholeDay = "";
let hours = Array.from({length:18},function(elem,idx){      //Array.from empty array crete krta hai or usme length ye btata hai ki array ki length kitni hogi
  return `${idx+6}:00 - ${idx+7}:00`;
})

hours.forEach(function(elem,idx){
  let savedData = prevData[idx] || "";
  
 wholeDay += ` <div class="day-planner-time">
        <p>${elem}</p>
        <input id=${idx} type="text" placeholder="..." value="${savedData}">
      </div>`

});

document.querySelector(".day-planner").innerHTML = wholeDay;
let dayPlannerInput = document.querySelectorAll(".day-planner input");

dayPlannerInput.forEach(function(elem){
elem.addEventListener("input",function(){
 prevData[elem.id] = elem.value;
  localStorage.setItem("prevData",JSON.stringify(prevData));
})
})
}

dailyPlanner();


function motivationalPage(){
  let quoteContent = document.querySelector(".quote-box .motivational-2 p");
let quoteAuthor = document.querySelector(".quote-box .motivational-2 h5");

async function fetchQuote(){
  let quote = await fetch("http://api.quotable.io/random");
  let quoteData = await quote.json();
  
   quoteContent.innerHTML = quoteData.content;
quoteAuthor.innerHTML = `Author - ${quoteData.author}`;
 
}

fetchQuote();
}
motivationalPage();

function pomoPage(){
var timer = document.querySelector(".pomodoro-1 h1");
let startBtn = document.querySelector(".pomodoro-2 .start");
let pauseBtn = document.querySelector(".pomodoro-2 .pause");
let resetBtn = document.querySelector(".pomodoro-2 .reset");

let timeInterval = null;
let totalSeconds = 25*60;

function updateTime(){
let minutes = Math.floor(totalSeconds/60);
let seconds = totalSeconds%60;
timer.innerHTML = `${String(minutes).padStart('2',0)}:${String(seconds).padStart('2',0)}` 

}    //padstart function ye ensure krta hai ki agar minutes or seconds single digit me hai to uske aage 0 add ho jaye jaise 1:5 ko 01:05 kr dega


function startTimer(){
  clearInterval(timeInterval) //taki baar baar startbtn pe click krne pe uski speed or na badhe
 timeInterval = setInterval(function(){
   if(totalSeconds > 0){
totalSeconds--;
updateTime();
}
 },1000);
}
function pauseTimer(){
  clearInterval(timeInterval)     //jo har 1000ms me chl rha rha vo interval clear ho jayega to aage time jayega hi nhi 
}
function resetTimer(){
  clearInterval(timeInterval)
  totalSeconds = 30*60;
  updateTime()
}
startBtn.addEventListener("click",startTimer)
pauseBtn.addEventListener("click",pauseTimer)
resetBtn.addEventListener("click",resetTimer) 
}
pomoPage();

 function weatherFuntionality(){
  var apiKey = '4353c36a169e45f4ab0125453250511';
let city = "badrinath"
let degree = document.querySelector('.header2 #deg');
let  Precipitation = document.querySelector('.header2 #prec');
let humidity = document.querySelector('.header2 #hum');
let wind = document.querySelector('.header2 #wind');

async function weatherApi(){
  let api = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)
  let apiData = await api.json();
  console.log(apiData);
  
  degree.innerHTML = `${apiData.current.temp_c}°C`
  Precipitation.innerHTML = `Precipitation ${apiData.current.precip_mm} `
  humidity.innerHTML= `Humidity ${apiData.current.humidity} kph`
  wind.innerHTML= `Wind ${apiData.current.wind_kph} kph`
}
weatherApi();


var day = document.querySelector('.header1 h1');
var dayDate = document.querySelector('.header1 h2');
let place = document.querySelector('.header1 h3');


function dateTime() {
  const totalDayOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]; 
  let date = new Date();
 let dayOfWeek = totalDayOfWeek[date.getDay()];
 let hours = date.getHours();
  let minutes = date.getMinutes();
  let ampm = hours >= 12 ? 'PM' : 'AM';
  let dateOfMonth = date.getDate();
  let month = date.getMonth();
  let year = date.getFullYear();

  dayDate.innerHTML = `${String(dateOfMonth).padStart(2,0)}/${month+1}/${year}`
  day.innerHTML = `${dayOfWeek}, ${hours}:${minutes} ${ampm}`
}
dateTime()
 }
weatherFuntionality();

  openFeatures();
 