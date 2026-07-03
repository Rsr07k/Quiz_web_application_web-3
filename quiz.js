let startbox=document.querySelector('.startbox');
let start=document.querySelector('.start');
let quiz=document.querySelector('.quiz-main');
let q=document.querySelector('.question p')
let A=document.querySelector('.option-1');
let B=document.querySelector('.option-2');
let C=document.querySelector('.option-3');
let D=document.querySelector('.option-4');
let opt=document.querySelectorAll('.opt');
let result=document.querySelector('.result');
let resultbox=document.querySelector('.result-box');
let retry=document.querySelector('.retry');


start.addEventListener('click', function(){
    startbox.style.display="none";
    quiz.style.display='flex';
    
    
    runquiz();
    
})


let obj=null;
let questionno=0;
let score=0;
let runquiz=async()=>{
  obj=await fetch('question.json');
 obj =await obj.json();
 traversequiz(obj);
 
}

let traversequiz=(obj)=>{
    q.textContent=obj[questionno].question;
    A.textContent= obj[questionno].options[0];
    B.textContent= obj[questionno].options[1];
    C.textContent= obj[questionno].options[2];
    D.textContent= obj[questionno].options[3];

}

opt.forEach(function(option){option.addEventListener('click',function(){
    if(option.textContent===obj[questionno].options[obj[questionno].answer]){
        score++;
        alert("Correct Answer");
    }
    else alert("Wrong Answer");
    
        
        questionno++;
        if(questionno===obj.length){
            quiz.style.display="none";
            resultbox.style.display="flex";
            runresult();
        }
        else {
            traversequiz(obj);
        }
    
})});

function runresult(){
    result.textContent=`Total : ${score} out of ${obj.length}`
}

retry.addEventListener('click',function(){
    questioncount=0;
    score=0;
    resultbox.style.display='none';
    startbox.style.display='flex';
    traversequiz();
})