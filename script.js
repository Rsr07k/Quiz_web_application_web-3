let form=document.querySelector('form');
let submit=document.querySelector('.submit');


validate=(obj)=>{
    if(obj['name'].value!=='Rohit')return false;
    if(obj['pass'].value!=='1234')return false;
    if(obj['dob'].value!=='2006-03-29')return false;
    if(obj['age'].value!=='18')return false;
    return true;
}
form.addEventListener('submit',function(e){
 e.preventDefault();
 let obj=e.target.elements;
 console.log(typeof(obj['pass'].value));
 if(validate(obj)){
    submit.textContent='Verified';
    location.href="quiz.html"
    
 }
 
})









