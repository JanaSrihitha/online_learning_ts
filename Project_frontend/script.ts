let enrolledCourses: string[] = [];
let currentQuestion = 0;
let score = 0;
let timer: any;
let timeLeft = 10;

const quizData = [
  { q: "What is Angular?", options: ["Framework","Language","Database"], correct: 0 },
  { q: "Angular uses?", options: ["Python","TypeScript","C++"], correct: 1 },
  { q: "Frontend example?", options: ["HTML","SQL","Java"], correct: 0 }
];

// LOGIN
(window as any).login = function(): void {
  const id = (document.getElementById('studentId') as HTMLInputElement).value;
  const pass = (document.getElementById('password') as HTMLInputElement).value;
  const name = (document.getElementById('username') as HTMLInputElement).value;

  if (id === "1SB22CS038" && pass === "19082004") {
    document.getElementById('loginPage')!.style.display = 'none';
    document.getElementById('mainApp')!.style.display = 'block';
    document.getElementById('welcomeUser')!.innerText = "Welcome, " + name;
  } else {
    document.getElementById('loginError')!.innerText = "Invalid credentials!";
  }
};

// LOGOUT
(window as any).logout = function(): void {
  location.reload();
};

// NAVIGATION
(window as any).showSection = function(section: string, btn: HTMLElement): void {
  ['courses','enrolled','video','quiz','certificate'].forEach(id=>{
    document.getElementById(id)!.style.display='none';
  });

  document.getElementById(section)!.style.display='flex';

  document.querySelectorAll("nav button").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");

  if(section==='quiz'){
    currentQuestion = 0;
    score = 0;
    loadQuestion();
  }
};

// ENROLL (FIXED)
(window as any).enroll = function(course: string): void {
  if (!enrolledCourses.includes(course)) {
    enrolledCourses.push(course);
    updateEnrolledList();
  } else {
    alert("Already enrolled!");
  }
};

function updateEnrolledList(){
  const list = document.getElementById("enrolledList")!;
  list.innerHTML = "";

  enrolledCourses.forEach(course=>{
    const li = document.createElement("li");
    li.innerText = course;
    list.appendChild(li);
  });
}

// VIDEO
(window as any).simulateProgress = function(): void {
  let percent=0;
  const interval=setInterval(()=>{
    if(percent>=100) clearInterval(interval);
    else{
      percent+=5;
      document.getElementById('progress')!.innerText=percent.toString();
      document.getElementById('bar')!.style.width=percent+"%";
    }
  },300);
};

// QUIZ
function loadQuestion(){
  clearInterval(timer);
  timeLeft = 10;

  const q = quizData[currentQuestion];

  document.getElementById("question")!.innerText = q.q;
  document.getElementById("result")!.innerText = "";

  const btns = document.querySelectorAll(".quiz-btn");
  btns[0].textContent=q.options[0];
  btns[1].textContent=q.options[1];
  btns[2].textContent=q.options[2];

  startTimer();
}

function startTimer(){
  timer = setInterval(()=>{
    timeLeft--;
    document.getElementById("timer")!.innerText = "⏱ Time Left: " + timeLeft;

    if(timeLeft<=0){
      clearInterval(timer);
      (window as any).nextQuestion();
    }
  },1000);
}

(window as any).checkAnswer = function(index:number):void{
  clearInterval(timer);

  if(index===quizData[currentQuestion].correct){
    score++;
    document.getElementById("result")!.innerText="✅ Correct!";
  }else{
    document.getElementById("result")!.innerText="❌ Wrong!";
  }
};

(window as any).nextQuestion = function():void{
  if(currentQuestion<quizData.length-1){
    currentQuestion++;
    loadQuestion();
  }else{
    showCertificate();
  }
};

// CERTIFICATE
function showCertificate(){
  document.getElementById('quiz')!.style.display='none';
  document.getElementById('certificate')!.style.display='flex';

  const name = (document.getElementById('username') as HTMLInputElement).value;

  document.getElementById('certText')!.innerText =
    "🎉 "+name+" scored "+score+"/"+quizData.length;
}
(window as any).playVideo = function(videoId: string): void {
  const frame = document.getElementById("videoFrame") as HTMLIFrameElement;
  frame.src = "https://www.youtube.com/embed/" + videoId;
};