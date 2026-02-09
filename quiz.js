const question = [
    {
      question: 'Who had composed the original Ramayana?',
      options: ['Rishi Valmiki', 'Tulsi Das', 'Kalidash', 'Vyas'],
      answer: 'Rishi Valmiki'
    },
    {
      question: 'Who challenged Ram to bend the Vishnu Dhanush??',
      options: ['Vlmiki', 'Vibishan', 'Narayan', 'Parshuram'],
      answer: 'Parshuram'
    },
    {
      question: 'What was the name of place where lord Rama visited for sita’s swayambar to marry her?',
      options: ['Mithila', 'Ayodhya', 'Lanka', 'Panchwati'],
      answer: 'Mithila'
    },
    {
      question: 'Who informs Rama first that Ravana has abducted Sita?',
      options: ['Jatayu', 'Jambuvan', 'Hanuman', 'Sugreev'],
      answer: 'Jatayu'
    },
    {
      question: 'This was the weapon used by Indrajeet against Hanuman. Identify the weapon used.?',
      options: ['Brahmastra', 'Gada', 'Trisul', 'Vishnu astra'],
      answer: 'Brahmastra'
    }
  ];
  
  let index = 0;
  let score = 0;
  let timer;
  let timeLeft = 10;
  

  const totalScore = question.length;
  const optionContainer = document.getElementById('option-container');
  const timeDisplay = document.getElementById('time');
  
  const showQuizQuestion = () => {
    const currentQuestion = question[index];
    const questionPlaceholder = document.getElementById('question');
    questionPlaceholder.innerText = currentQuestion.question;
    optionContainer.innerHTML = '';
  
    currentQuestion.options.forEach((option) => {
      const div = document.createElement('div');
      div.classList.add('options');
      div.innerText = option;
  
      if (option === currentQuestion.answer) {
        div.id = 'correct-answer';
      }
  
      div.addEventListener('click', function () {
        clearInterval(timer); // stop timer on selection
  
        if (option === currentQuestion.answer) {
          div.style.backgroundColor = '#63AB50';
          alert(`Hooray! That's correct 🥳`);
          score++;
        } else {
          div.style.backgroundColor = '#A11F12';
          alert(`Oops! That's incorrect 🥺`);
          document.getElementById('correct-answer').style.backgroundColor = '#63AB50';
        }
  
        if (index < question.length - 1) {
          document.getElementById('next-btn').style.visibility = 'visible';
        } else {
          quizCompleted();
        }
      });
  
      optionContainer.append(div);
    });
  
    startTimer(); // start timer on every question
  };
  
  const nextBtn = document.getElementById('next-btn');
  nextBtn.addEventListener('click', () => {
    index++;
    timeLeft = 10;
    document.getElementById('next-btn').style.visibility = 'hidden';
    showQuizQuestion();
  });
  
  const startQuiz = () => {
    document.getElementById('start-btn').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';
    showQuizQuestion();
  };
  
  const quizCompleted = () => {
    clearInterval(timer);
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('quiz-completed').style.display = 'block';
    document.getElementById('final-score').innerText = `${score} / ${totalScore}`;
  };
  
  const startTimer = () => {
    timeLeft = 10;
    timeDisplay.innerText = timeLeft;
  
    timer = setInterval(() => {
      timeLeft--;
      timeDisplay.innerText = timeLeft;
  
      if (timeLeft === 0) {
        clearInterval(timer);
        alert("⏰ Time's up!");
  
        document.getElementById('correct-answer').style.backgroundColor = '#63AB50';
  
        if (index < question.length - 1) {
          document.getElementById('next-btn').style.visibility = 'visible';
        } else {
          quizCompleted();
        }
      }
    }, 1000);
  };
  