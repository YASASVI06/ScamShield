let chart;
let securityScore=100;

initializeChart();
showHistory();
loadTip();
loadNews();



function initializeChart(){

chart=new Chart(

document.getElementById(
"riskChart"
),

{

type:"doughnut",

data:{

labels:[
"Risk",
"Safe"
],

datasets:[{

data:[0,100]

}]

}

});

}



function updateChart(score){

chart.data.datasets[0]
.data=[score,100-score];

chart.update();

}



function updateSecurity(score){

securityScore=
Math.max(
0,
securityScore-score
);

document.getElementById(
"overallScore"
).innerText=

securityScore+"/100";

}



function checkPassword(){

const p=
document.getElementById(
"passwordInput"
).value;

if(!p){

alert(
"Enter password"
);

return;

}

let score=0;

if(p.length>=8)
score++;

if(/[A-Z]/.test(p))
score++;

if(/[a-z]/.test(p))
score++;

if(/[0-9]/.test(p))
score++;

if(/[!@#$%^&*]/.test(p))
score++;

const percent=
score*20;

document.getElementById(
"strengthBar"
).style.width=
percent+"%";

document.getElementById(
"passwordResult"
).innerText=

percent>80?
"Strong":
percent>40?
"Medium":
"Weak";

updateChart(
100-percent
);

updateSecurity(
100-percent
);

saveHistory(
"Password Checked"
);

}



function checkMessage(){

const text=
document.getElementById(
"messageInput"
)
.value
.toLowerCase();

if(!text){

alert(
"Paste message"
);

return;

}

let score=0;

const suspicious=[

"otp",
"urgent",
"bank",
"verify",
"won",
"claim",
"click here",
"free money"

];

suspicious.forEach(word=>{

if(text.includes(word))
score+=15;

});

score=
Math.min(score,100);

document.getElementById(
"messageResult"
).innerText=

`Risk: ${score}%`;

updateChart(score);

updateSecurity(score);

saveHistory(
"Message Checked"
);

}



async function checkURL(){

const url=
document.getElementById(
"urlInput"
).value;

if(!url){

alert(
"Enter URL"
);

return;

}

const result=
document.getElementById(
"urlResult"
);

result.innerText=
"Scanning...";

try{

const response=
await fetch(

`https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${API_KEY}`,

{

method:"POST",

headers:{

"Content-Type":
"application/json"

},

body:
JSON.stringify({

client:{

clientId:
"ScamShield",

clientVersion:
"1.0"

},

threatInfo:{

threatTypes:[

"MALWARE",
"SOCIAL_ENGINEERING"

],

platformTypes:[

"ANY_PLATFORM"

],

threatEntryTypes:[

"URL"

],

threatEntries:[

{url:url}

]

}

})

}

);

const data=
await response.json();

if(data.matches){

result.innerHTML=

"⚠ Dangerous URL";

updateChart(90);

updateSecurity(90);

saveHistory(
"Dangerous URL"
);

}
else{

result.innerHTML=

"✅ URL looks safe";

updateChart(10);

saveHistory(
"Safe URL"
);

}

}
catch{

result.innerText=
"Unable to scan";

}

}



function startVoice(){

const recognition=

new(
window.SpeechRecognition||

window.webkitSpeechRecognition
)();

recognition.start();

document.getElementById(
"voiceStatus"
).innerText=
"Listening...";

recognition.onresult=
function(event){

const speech=

event.results[0][0]
.transcript;

document.getElementById(
"messageInput"
).value=
speech;

document.getElementById(
"voiceStatus"
).innerText=
speech;

checkMessage();

};

}



async function loadNews(){

try{

const response=
await fetch(

`https://newsapi.org/v2/everything?q=cybersecurity&pageSize=5&apiKey=${NEWS_API_KEY}`

);

const data=
await response.json();

const list=
document.getElementById(
"newsList"
);

list.innerHTML="";

data.articles.forEach(article=>{

list.innerHTML+=

`<li>
<a href="${article.url}"
target="_blank">

${article.title}

</a>
</li>`;

});

}
catch{

document.getElementById(
"newsList"
).innerHTML=

"<li>Unable to load news</li>";

}

}



function loadTip(){

const cyberTips=[

"Never share OTPs with anyone.",

"Enable two-factor authentication.",

"Use strong passwords with symbols.",

"Do not click suspicious links.",

"Use different passwords for every site.",

"Update software regularly.",

"Avoid public Wi-Fi for banking.",

"Verify URLs before logging in.",

"Never trust unknown attachments.",

"Use password managers."

];

const randomTip=

cyberTips[
Math.floor(
Math.random()*cyberTips.length
)
];

document.getElementById(
"tip"
).innerText=
randomTip;

}



function saveHistory(item){

let history=

JSON.parse(
localStorage.getItem(
"history"
)
)||[];

history.push(item);

history=
history.slice(-10);

localStorage.setItem(

"history",

JSON.stringify(history)

);

showHistory();

}



function showHistory(){

const list=
document.getElementById(
"history"
);

list.innerHTML="";

let history=

JSON.parse(
localStorage.getItem(
"history"
)
)||[];

history
.slice()
.reverse()
.forEach(item=>{

list.innerHTML+=
`<li>${item}</li>`;

});

}



document
.getElementById(
"themeBtn"
)
.addEventListener(

"click",

()=>{

document.body.classList.toggle(
"dark"
);

}

);