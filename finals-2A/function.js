document.getElementById("password").addEventListener("input", function(){
  const password = this.value;
  const UpperCasePattern = /[A-Z]/;
  const LowerCasePattern = /[a-z]/;
  const NumberCharPattern = /[0-9]/;
  const SpecialCharPattern = /[!@#$%^&*()_+=-{}:"<>?]/;
  const EightCharPattern = /.{8,}/;


  UpdateValidation("UpperCase", UpperCasePattern.test(password));
  UpdateValidation("lowercase", LowerCasePattern.test(password));
  UpdateValidation("number", NumberCharPattern.test(password));
  UpdateValidation("specialchar", SpecialCharPattern.test(password));
  UpdateValidation("eightchar", EightCharPattern.test(password));



  function UpdateValidation(elementid, isValid){

    const element = document.getElementById(elementid);
    const icon = element.querySelector("i");

    if(isValid){
      element.classList.remove("Invalid");
      element.classList.add("Valid");
      icon.classList.remove("bi-shield-fill-x");
      icon.classList.add("bi-shield-fill-check");
    } else {
      element.classList.remove("Valid");
      element.classList.add("Invalid");
      icon.classList.remove("bi-shield-fill-check");
      icon.classList.add("bi-shield-fill-x");
    }
  }


});