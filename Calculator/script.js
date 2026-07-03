const display=document.querySelector('.box');
const buttons=document.querySelectorAll('button');

buttons.forEach(button=>{
    button.addEventListener('click',()=>{
        const value=button.innerText;
        if(value==='='){
            try{
                display.value=eval( display.value);
            }
            catch{
                display.value="Error";
            }
        }
        else if(value==='C'){
             display.value=" ";

        }
        else if(value=== 'Del'){
              display.value= display.value.slice(0, -1);

        }
        else{
            display.value +=value;
        }
    });
});