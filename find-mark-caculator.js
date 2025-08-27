const form=document.querySelector('#gradeForm');
const midMarkInputElement=document.querySelector('#midMark');
const activityMarkInputElement=document.querySelector('#activityMark');
const materialMarkInputElement=document.querySelector('#materialMark');
const finalMarkContainerElement=document.querySelector('.final-mark-container');
const infoElement=document.querySelector('.info');
const subjectWithoutTasksElement=document.querySelector('.subject-without-tasks');

const materialInputContrainer=document.querySelector('.input-container.material-mark');
const midInputContrainer=document.querySelector('.input-container.mid-mark');
const activityInputContrainer=document.querySelector('.input-container.activity-mark');


console.log(materialInputContrainer)






const midMarkErrorElement=document.querySelector('#midMark-error');
const activityMarkErrorElement=document.querySelector('#activityMark-error');
const materialMarkErrorElement=document.querySelector('#materialMark-error');
const inputValidationErrorElement=document.querySelector('.input-validation-error');



function isValidInput(value,allowEmpty){
     if(allowEmpty&&value=='')return true;
     if(value=='')return false;
     const v=parseFloat(value);
    return v>=0 && v<=100;

}

form.addEventListener('submit',async(e)=>{

e.preventDefault();
// input validation 
    let validValues=true;
    const midMark=midMarkInputElement.value;
    const taskMark=activityMarkInputElement.value;
    const subjectMark=materialMarkInputElement.value;

     const midMarkstatusIconElement=document.querySelector('#status-icon-mid-mark ');
     const subjectMarkstatusIconElement=document.querySelector('#status-icon-material-mark');
     const taskMarkstatusIconElement=document.querySelector('#status-icon-activity-mark');


    if(!isValidInput(midMark,false)){
            console.log("ssss")
       midMarkErrorElement.style.display="block";
changeStatusIcon(midMarkstatusIconElement,"fa-solid fa-circle-info","#EA1010BA");
midInputContrainer.classList.add('error');

     validValues=false;
    }else{
        midMarkErrorElement.style.display="none";
changeStatusIcon(midMarkstatusIconElement,"fa-solid fa-check","#63E6BE")
midInputContrainer.classList.remove('error');

    }

      if(!isValidInput(taskMark,true)){
       activityMarkErrorElement.style.display="block";

changeStatusIcon(taskMarkstatusIconElement,"fa-solid fa-circle-info","#EA1010BA")

     validValues=false;
    }else{
      if(taskMark!=""){
        activityMarkErrorElement.style.display="none";
        changeStatusIcon(taskMarkstatusIconElement,"fa-solid fa-check","#63E6BE")
      }

    }
      if(!isValidInput(subjectMark,false)){
       materialMarkErrorElement.style.display="block";
changeStatusIcon(subjectMarkstatusIconElement,"fa-solid fa-circle-info","#EA1010BA")

     validValues=false;
    }else{
        materialMarkErrorElement.style.display="none";
        changeStatusIcon(subjectMarkstatusIconElement,"fa-solid fa-check","#63E6BE")

    }



     if(!validValues){
      finalMarkContainerElement.textContent="";
      inputValidationErrorElement.textContent="الرجاء التاكد من المدخلات "
       inputValidationErrorElement.style.display="block";
       finalMarkContainerElement.style.display="none";
     }else{
      inputValidationErrorElement.style.display="none";
      
      //caculate the final mark by post request
      try{
      const  response=await fetch("https://zmyl.azurewebsites.net/api/Calculator/FinalMark", {
  method: "POST",
  body: JSON.stringify({
    midExamMark: parseFloat(midMark),
    subjectMark:parseFloat(subjectMark),
    taskMark: isNaN(parseFloat(taskMark))?-1:parseFloat(taskMark)
  }),
  headers: {
    "Content-type": "application/json; charset=UTF-8"
  }
});
    const data = await response.json();

if(response.ok){
  finalMarkContainerElement.innerHTML=`
  <div class="final-mark">
  ${data.finalMark} :علامة الامتحان النهائي</div>
`
finalMarkContainerElement.style.display="block";


/* clear the input */
//  clearInput();
}
}catch(err){

     finalMarkContainerElement.textContent=""
    inputValidationErrorElement.textContent = "فشل الاتصال بالخادم";
    inputValidationErrorElement.style.display = "block";
    finalMarkContainerElement.style.display="none"

}

     }

});




/* control in the activity icons in the footer*/ 
const footerIconsElements=document.querySelectorAll("footer i");
console.log(footerIconsElements)
footerIconsElements.forEach((icon)=>{
icon.addEventListener('click',()=>{
  footerIconsElements.forEach((e)=>{e.classList.remove('active')});

  icon.classList.add('active');

  })
})

function changeStatusIcon(element,c,color){
  element.classList.value=c;
  element.style.color=color;

}


/* display all subject wich without tasks*/
const spanElement=infoElement.querySelector("span");

spanElement.addEventListener('click',()=>{
 
    subjectWithoutTasksElement.classList.toggle('active');
     console.log("sss")
 



})


/* clear the input */
// function  clearInput(){
//   midMarkInputElement.value="";
// activityMarkInputElement.value="";
// materialMarkInputElement.value="";

//  };