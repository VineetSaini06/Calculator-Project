// let input = document.getElementById('inputBox');
// let buttons=document.querySelectorAll('button');

// let string="";
// let arr=Array.from(buttons);
// arr.forEach(button => {
//     button.addEventListener('click', (e) =>{
//         if(e.target.innerHTML == '='){
//             string=eval(string);
//             input.value =string;
//         }

//         else if(e.target.innerHTML == 'AC'){
//             string="";
//             input.value=string;
//         }
//         else if(e.target.innerHTML=='DEL'){
//             string=string.substring(0,string.length-1);
//             input.value=string;

//         }
//         else{
//             string+=e.target.innerHTML;
//             input.value=string;
//         }

        
//     })
// })

 const input = document.getElementById('inputBox');
    const buttons = document.querySelectorAll('button');

    let expression = "";

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const value = btn.dataset.value;

        // AC (All Clear)
        if (value === 'AC') {
          expression = "";
          input.value = "";
          return;
        }

        // DEL (Delete last character)
        if (value === 'DEL') {
          expression = expression.slice(0, -1);
          input.value = expression;
          return;
        }

        // When "=" pressed → evaluate
        if (value === '=') {
          try {
            const result = safeEvaluate(expression);
            input.value = result;
            expression = result.toString();
          } catch (err) {
            input.value = "Error";
            expression = "";
          }
          return;
        }

        // Prevent invalid operator combinations like ++ or +*
        const lastChar = expression.slice(-1);
        if (isOperator(value) && isOperator(lastChar)) {
          expression = expression.slice(0, -1);
        }

        // Add pressed button value to expression
        expression += value;
        input.value = expression;
      });
    });

    // Helper function: check if char is operator
    function isOperator(char) {
      return ['+', '-', '*', '/', '%'].includes(char);
    }

    // Safe expression evaluation (no eval)
    function safeEvaluate(expr) {
      // Allow only valid characters
      if (!/^[0-9+\-*/%.() ]+$/.test(expr)) {
        throw new Error("Invalid Expression");
      }

      // Handle percentage (e.g., 50% → 50/100)
      expr = expr.replace(/%/g, '/100');

      // Evaluate safely using Function constructor
      const result = new Function('return ' + expr)();

      // Handle divide-by-zero or invalid math
      if (result === Infinity || isNaN(result)) throw new Error("Math Error");

      return result;
    }




//https://chatgpt.com/share/6914488c-0964-8008-a3bc-34fcb0ea47b0