// function for validating the user input
export function validateIp(inputField){
    if(inputField.validity.valueMissing){
        alert("Please provide an IP Address");
        return false;
    }
    else if(inputField.validity.patternMismatch){
        alert("Please provide valid IP Address");
        return false;
    }
    else{
return true;
    }
}