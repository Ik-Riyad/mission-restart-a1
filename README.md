1) What is the difference between null and undefined?
    Ans: Both represent "nothingness," but they differ in intent.
    
2) What is the use of the map() function in JavaScript? How is it different from forEach()?
    Ans: Both iterate over arrays, but their "output" is what sets them apart.

3) What is the difference between == and ===?
    Ans: == (Loose Equality): Compares values after converting them to a common type (Type Coercion).
    Compares both the value and the type. No conversion happens.

4) What is the significance of async/await in fetching API data?
    Ans: Before async/await, we used "Callbacks" (which led to messy code called "Callback Hell") and "Promises."
    
5) Explain the concept of Scope in JavaScript (Global, Function, Block).
    Ans: Scope determines the visibility or accessibility of variables.

        A. Global Scope: Variables declared outside any function or block. They are accessible from anywhere in your code.

        B. Function Scope: Variables declared inside a function (using var, let, or const) can only be accessed within that function.

        C. Block Scope: Introduced with ES6 (let and const). Variables declared inside curly braces {}—like an if statement or a for loop—cannot be  accessed outside those braces.