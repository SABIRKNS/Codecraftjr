/* CodeSprouts course content. Checks: out (exact printed lines), re (regex the code must match), ck (custom), test (expression run after the code). */
var COURSE={
a:[
{u:"Unit 1: Move it!",items:[
 {k:"a1.1",t:"Go to the star",x:"Tap commands to build a program, then press Run. Get the robot to the star.",hint:"The star is 3 steps up. Tap Forward 3 times.",s:{x:0,y:4,d:0},g:[{x:0,y:1}],c:["F","L","R"]},
 {k:"a1.2",t:"Take a turn",x:"The robot can turn. Reach the star.",hint:"Forward, Forward, Turn right, Forward, Forward.",s:{x:0,y:4,d:0},g:[{x:2,y:2}],c:["F","L","R"]},
 {k:"a1.3",t:"Two turns",x:"Go up, then across.",hint:"Forward 4 times, Turn right, Forward 2 times.",s:{x:0,y:4,d:0},g:[{x:2,y:0}],c:["F","L","R"]},
 {k:"a1.4",t:"Zigzag",x:"Zig, then zag! Reach the star in the middle.",hint:"Forward, Right, Forward, Left, Forward, Right, Forward.",s:{x:0,y:4,d:0},g:[{x:2,y:2}],c:["F","L","R"]},
 {k:"a1.5",t:"Two stars",x:"Collect BOTH stars. The robot picks one up when it walks onto it.",hint:"Forward twice to the first star, turn right, Forward twice.",s:{x:0,y:4,d:0},g:[{x:0,y:2},{x:2,y:2}],c:["F","L","R"]}
]},
{u:"Unit 2: Star collector",items:[
 {k:"a2.1",t:"Turn left",x:"This robot starts on the right. Collect both stars.",hint:"Forward 2, Turn left, Forward 2.",s:{x:4,y:4,d:0},g:[{x:4,y:2},{x:2,y:2}],c:["F","L","R"]},
 {k:"a2.2",t:"Three stars",x:"Plan a path that visits all three stars.",hint:"Forward 2, Left, Forward 2, Right, Forward 2.",s:{x:2,y:4,d:0},g:[{x:2,y:2},{x:0,y:2},{x:0,y:0}],c:["F","L","R"]},
 {k:"a2.3",t:"Start at the top",x:"This time the robot faces down. Remember: left and right are from the robot's point of view!",hint:"Forward 2, Left, Forward 2, Right, Forward 2.",s:{x:0,y:0,d:2},g:[{x:0,y:2},{x:2,y:2},{x:2,y:4}],c:["F","L","R"]},
 {k:"a2.4",t:"Square corner",x:"Collect all three stars around the corner.",hint:"Forward 2, Right, Forward 2, Right, Forward 2.",s:{x:1,y:3,d:0},g:[{x:1,y:1},{x:3,y:1},{x:3,y:3}],c:["F","L","R"]},
 {k:"a2.5",t:"Treasure trail",x:"A long trail with four stars. Plan it first!",hint:"Forward 4, Left, Forward 2, Left, Forward 2, Right, Forward 2.",s:{x:0,y:4,d:1},g:[{x:4,y:4},{x:4,y:2},{x:2,y:2},{x:2,y:0}],c:["F","L","R"]}
]},
{u:"Unit 3: Loops",items:[
 {k:"a3.1",t:"Repeat power!",x:"Tapping Forward again and again is boring. A Repeat block does it for you. Put Forward inside Repeat, then End repeat. You may use only 3 blocks.",hint:"Repeat 4x, Forward, End repeat.",s:{x:0,y:4,d:0},g:[{x:0,y:0}],max:3,c:["F","L","R","P2","P3","P4","E"]},
 {k:"a3.2",t:"Repeat sideways",x:"Same idea, but the robot faces right. 3 blocks only!",hint:"Repeat 4x, Forward, End repeat.",s:{x:0,y:4,d:1},g:[{x:4,y:4}],max:3,c:["F","L","R","P2","P3","P4","E"]},
 {k:"a3.3",t:"Two repeats",x:"Use two repeats to reach the far corner. 7 blocks at most.",hint:"Repeat 4x Forward End, Turn right, Repeat 4x Forward End.",s:{x:0,y:4,d:0},g:[{x:4,y:0}],max:7,c:["F","L","R","P2","P3","P4","E"]},
 {k:"a3.4",t:"Stars in a row",x:"Collect four stars in a row with just 3 blocks.",hint:"Repeat 4x, Forward, End repeat.",s:{x:0,y:2,d:1},g:[{x:1,y:2},{x:2,y:2},{x:3,y:2},{x:4,y:2}],max:3,c:["F","L","R","P2","P3","P4","E"]},
 {k:"a3.5",t:"Staircase",x:"Climb the staircase with ONE repeat. Inside it: Forward, Right, Forward, Left. 6 blocks at most.",hint:"Repeat 4x [ Forward, Right, Forward, Left ] End repeat.",s:{x:0,y:4,d:0},g:[{x:4,y:0}],max:6,c:["F","L","R","P2","P3","P4","E"]}
]},
{u:"Unit 4: Smart robot",items:[
 {k:"a4.1",t:"Walls!",x:"The 🧱 walls block the robot. Find a way round.",hint:"Forward, Right, Forward 2, Left, Forward.",s:{x:0,y:4,d:0},g:[{x:2,y:2}],w:[{x:0,y:2}],c:["F","L","R","P2","P3","P4","E"]},
 {k:"a4.2",t:"Maze",x:"A longer way round the wall.",hint:"Forward 3, Right, Forward 2, Right, Forward.",s:{x:0,y:4,d:0},g:[{x:2,y:2}],w:[{x:1,y:3},{x:1,y:2}],c:["F","L","R","P2","P3","P4","E"]},
 {k:"a4.3",t:"Repeat until",x:"New block: Repeat until ⭐ keeps going until every star is collected. You don't even need to count. 3 blocks only.",hint:"Repeat until star, Forward, End repeat.",s:{x:0,y:4,d:0},g:[{x:0,y:0}],max:3,c:["F","L","R","U","E"]},
 {k:"a4.4",t:"Turn at the wall",x:"New block: If path blocked does what is inside only when the robot can't go forward (a wall or the edge). Use it to turn left at the edge. 6 blocks.",hint:"Repeat until star: [ If path blocked: Turn left. End. Forward. ] End.",s:{x:0,y:4,d:1},g:[{x:4,y:0}],max:6,c:["F","L","R","U","I","E"]},
 {k:"a4.5",t:"Boss level",x:"Collect all three stars around the walls. 11 blocks at most.",hint:"Repeat 4x Forward End, Right, Repeat 4x Forward End, Right, Repeat 4x Forward End.",s:{x:0,y:4,d:0},g:[{x:0,y:0},{x:4,y:0},{x:4,y:4}],w:[{x:1,y:1},{x:2,y:1},{x:3,y:1},{x:1,y:3},{x:2,y:3},{x:3,y:3}],max:11,c:["F","L","R","P2","P3","P4","E"]}
]}
],
b:[
{u:"Unit 1: Hello, code!",items:[
 {k:"b1.1",t:"Say hello",x:"console.log() shows words on the screen. Words go inside quotes. Every line ends with a semicolon ;",task:"Change the message so it says hello to YOU (use your name).",code:"console.log(\"Hello!\");",hint:"Try: console.log(\"Hello, Sam!\"); with your own name.",ck:function(L){return L.length>0&&/hello/i.test(L[0])&&L[0].trim().toLowerCase()!=="hello!"}},
 {k:"b1.2",t:"Many lines",x:"Each console.log makes a new line of output.",task:"Print three lines: your name, your age and your favourite colour.",code:"console.log(\"My name is ...\");",hint:"Write three console.log lines, one under the other.",ck:function(L,c){return L.length>=3&&(c.match(/console\.log/g)||[]).length>=3}},
 {k:"b1.3",t:"Comments",x:"Two slashes // make a comment. The computer skips comments. Programmers use them for notes, or to switch a line off.",task:"Switch the second line back on so the output is Start, I can code!, End.",code:"console.log(\"Start\");\n// console.log(\"I can code!\");\nconsole.log(\"End\");",hint:"Delete the // at the start of line 2.",out:["Start","I can code!","End"]},
 {k:"b1.4",t:"Squash the bug",x:"A bug is a mistake in code. Every quote and bracket that opens must close.",task:"This code has a bug. Fix it so it prints Hello world.",code:"console.log(\"Hello world)",hint:"A quote mark is missing, and don't forget the ) and ;",out:["Hello world"]},
 {k:"b1.5",type:"quiz",t:"Unit 1 quiz",qs:[
  {q:"What does console.log() do?",o:["Shows something on the screen","Deletes your code","Makes the computer faster"],a:0},
  {q:"What does // at the start of a line do?",o:["Makes it a comment the computer ignores","Prints the line twice","Stops the program"],a:0},
  {q:"Which line is written correctly?",o:["console.log(\"Hi\");","console.log(\"Hi);","console.log(Hi\");"],a:0}]}
]},
{u:"Unit 2: Variables and maths",items:[
 {k:"b2.1",t:"Variables are boxes",x:"A variable stores something. let snack = \"popcorn\"; makes a box called snack. Use + to join words together.",task:"Change snack to your favourite. Then print: My favourite snack is (your snack). Use the variable!",code:"let snack = \"popcorn\";\n// print the sentence below\n",hint:"console.log(\"My favourite snack is \" + snack);",test:"typeof snack==='string'&&snack.length>0",ck:function(L,c){return L.length>0&&/^My favourite snack is .+/.test(L[0])&&c.indexOf("+")>-1}},
 {k:"b2.2",t:"Changing a variable",x:"A variable can change: score = score + 10 means take the old score, add 10, and store it again.",task:"Double the score after the two additions so the program prints 30.",code:"let score = 0;\nscore = score + 10;\nscore = score + 5;\n// double the score here\nconsole.log(score);",hint:"score = score * 2;",out:["30"],re:"score\\s*(\\*=|=\\s*score\\s*\\*)"},
 {k:"b2.3",t:"Computer maths",x:"Use + - * / for add, subtract, multiply, divide. The % sign gives the remainder: 17 % 5 is 2 because 17 = 5+5+5 and 2 is left.",task:"Print three lines: 100 divided by 4, then 2*3+4, then the remainder of 17 divided by 5.",code:"// print the three answers using console.log\n",hint:"console.log(100 / 4); console.log(2 * 3 + 4); console.log(17 % 5);",out:["25","10","2"],re:"%"},
 {k:"b2.4",t:"Join text and numbers",x:"You can join text and numbers with +. Example: \"Score: \" + 10 gives Score: 10.",task:"Set name and age to your own, then print a sentence like: Sam is 10 years old",code:"let name = \"Sam\";\nlet age = 10;\n// print: name is age years old\n",hint:"console.log(name + \" is \" + age + \" years old\");",ck:function(L,c){return L.length>0&&/^.+ is \d+ years old$/.test(L[0])&&/name/.test(c)&&/age/.test(c)&&/\+|`/.test(c)}},
 {k:"b2.5",type:"quiz",t:"Unit 2 quiz",qs:[
  {q:"let age = 9; age = age + 1; What is age now?",o:["10","9","91"],a:0},
  {q:"What is 17 % 5?",o:["2","3","12"],a:0},
  {q:"What does \"5\" + \"5\" give in JavaScript?",o:["55 (joined text)","10","An error"],a:0}]}
]},
{u:"Unit 3: Making decisions",items:[
 {k:"b3.1",t:"If",x:"if asks a question. If the answer is yes, the code in curly braces runs.\nif (age > 10) { ... }",task:"If temp is more than 25, print Wear shorts.",code:"let temp = 30;\n// write your if here\n",hint:"if (temp > 25) { console.log(\"Wear shorts\"); }",out:["Wear shorts"],re:"if\\s*\\("},
 {k:"b3.2",t:"Else",x:"else says what to do when the answer is no.",task:"Add an else that prints teen. Then change age to 15 and run.",code:"let age = 10;\nif (age < 13) {\n  console.log(\"kid\");\n}",hint:"After the closing } add: else { console.log(\"teen\"); } and set age to 15.",out:["teen"],re:"else"},
 {k:"b3.3",t:"Exactly equal",x:"Use three equal signs === to check if two things are exactly the same. One = is for storing, === is for asking.",task:"Print Access granted if guess is exactly apple, otherwise print Denied. Set guess to apple.",code:"let guess = \"banana\";\n// check the password\n",hint:"if (guess === \"apple\") { ... } else { ... } and change guess to \"apple\".",out:["Access granted"],re:"==="},
 {k:"b3.4",t:"Else if",x:"Chain questions with else if. The computer stops at the first yes.",task:"Print the grade for score: A if 80 or more, B if 60 or more, otherwise C.",code:"let score = 72;\n// print A, B or C\n",hint:"if (score >= 80) {...} else if (score >= 60) {...} else {...}",out:["B"],re:"else if"},
 {k:"b3.5",t:"And, or",x:"&& means AND (both must be true). || means OR (at least one is true).",task:"You can ride if height is 120 or more AND age is 8 or more. Print Ride! if you can.",code:"let height = 130;\nlet age = 9;\n// write the rule\n",hint:"if (height >= 120 && age >= 8) { console.log(\"Ride!\"); }",out:["Ride!"],re:"&&"},
 {k:"b3.6",type:"quiz",t:"Unit 3 quiz",qs:[
  {q:"Which symbol checks that two things are exactly equal?",o:["===","=","=>"],a:0},
  {q:"If the if question is false, what runs?",o:["The else part","The if part","Nothing ever"],a:0},
  {q:"What does && mean?",o:["AND: both must be true","OR: one is enough","NOT"],a:0}]}
]},
{u:"Unit 4: Loops",items:[
 {k:"b4.1",t:"Loops repeat",x:"A for loop repeats code. for (let i = 1; i <= 3; i++) runs 3 times, with i = 1, 2, 3.",task:"Print the numbers 1 to 5, one on each line.",code:"for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",hint:"Change the 3 to a 5.",out:["1","2","3","4","5"],re:"for|while"},
 {k:"b4.2",t:"Count by twos",x:"i += 2 adds 2 each time round the loop.",task:"Print 2, 4, 6, 8, 10.",code:"for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",hint:"Start i at 2, stop at 10, and use i += 2.",out:["2","4","6","8","10"],re:"for|while"},
 {k:"b4.3",t:"Countdown",x:"i-- takes 1 away each time, so a loop can count backwards.",task:"Print 5, 4, 3, 2, 1 and then Blast off!",code:"// countdown here\n",hint:"for (let i = 5; i >= 1; i--) { ... } then one more console.log.",out:["5","4","3","2","1","Blast off!"],re:"for|while"},
 {k:"b4.4",t:"Add them up",x:"A loop can build up an answer, like a running total.",task:"Add the numbers 1 to 10 together and print the total (55).",code:"let total = 0;\n// loop from 1 to 10 adding i to total\nconsole.log(total);",hint:"for (let i = 1; i <= 10; i++) { total = total + i; }",out:["55"],re:"for|while"},
 {k:"b4.5",t:"While loop",x:"A while loop keeps going as long as its question is true. Be careful: if nothing changes, it never stops!",task:"This loop never ends right now. Make n double each time so it stops (prints 128).",code:"let n = 1;\nwhile (n < 100) {\n  // double n here\n}\nconsole.log(n);",hint:"n = n * 2;",out:["128"],re:"while"},
 {k:"b4.6",t:"Star triangle",x:"\"*\".repeat(3) makes ***. Use it inside a loop.",task:"Print a triangle: one star, then two, then three, then four.",code:"for (let i = 1; i <= 4; i++) {\n  // print i stars\n}",hint:"console.log(\"*\".repeat(i));",out:["*","**","***","****"],re:"for"},
 {k:"b4.7",type:"quiz",t:"Unit 4 quiz",qs:[
  {q:"for (let i = 0; i < 3; i++) runs how many times?",o:["3","2","4"],a:0},
  {q:"What often makes a loop never end?",o:["The counter never changes","Using let","Using console.log"],a:0},
  {q:"What does i++ do?",o:["Adds 1 to i","Makes i zero","Doubles i"],a:0}]}
]},
{u:"Unit 5: Lists",items:[
 {k:"b5.1",t:"Arrays",x:"An array is a list: let fruits = [\"apple\", \"banana\", \"cherry\"]; Counting starts at 0, so fruits[0] is apple.",task:"Print the second fruit.",code:"let fruits = [\"apple\", \"banana\", \"cherry\"];\n",hint:"console.log(fruits[1]);",out:["banana"],re:"fruits\\["},
 {k:"b5.2",t:"Add to a list",x:"push adds an item to the end. .length tells you how many items there are.",task:"Add mango and kiwi to the list, then print how many fruits there are (4).",code:"let fruits = [\"apple\", \"banana\"];\n// add two fruits\nconsole.log(fruits.length);",hint:"fruits.push(\"mango\"); fruits.push(\"kiwi\");",out:["4"],re:"push"},
 {k:"b5.3",t:"Visit every item",x:"for (let p of pets) goes through the list one item at a time, calling each p.",task:"Print I love cat, I love dog, I love fish (one per line).",code:"let pets = [\"cat\", \"dog\", \"fish\"];\n",hint:"for (let p of pets) { console.log(\"I love \" + p); }",out:["I love cat","I love dog","I love fish"],re:"for"},
 {k:"b5.4",t:"Find the biggest",x:"Keep the best-so-far in a variable, and update it if you find something bigger.",task:"Print the biggest number in the list (19). Use a loop and an if.",code:"let nums = [4, 19, 7, 12];\nlet biggest = nums[0];\n// loop and compare\nconsole.log(biggest);",hint:"for (let n of nums) { if (n > biggest) { biggest = n; } }",out:["19"],ck:function(L,c){return /if/.test(c)&&/for|while/.test(c)}},
 {k:"b5.5",type:"quiz",t:"Unit 5 quiz",qs:[
  {q:"In [\"a\", \"b\", \"c\"], which index is \"a\"?",o:["0","1","a"],a:0},
  {q:"What does push do?",o:["Adds an item to the end","Removes the first item","Sorts the list"],a:0},
  {q:"What does fruits.length give you?",o:["How many items","The last item","The first item"],a:0}]}
]},
{u:"Unit 6: Functions and project",items:[
 {k:"b6.1",t:"Your first function",x:"A function is a mini-program with a name. return sends an answer back out.",task:"Finish greet(name) so greet(\"Sam\") returns Hi, Sam",code:"function greet(name) {\n  // return \"Hi, \" and the name\n}",hint:"return \"Hi, \" + name;",test:"typeof greet==='function'&&greet('Sam')==='Hi, Sam'&&greet('Ana')==='Hi, Ana'"},
 {k:"b6.2",t:"Two inputs",x:"A function can take many inputs (parameters), separated by commas.",task:"Finish add(a, b) so it returns a + b.",code:"function add(a, b) {\n  \n}",hint:"return a + b;",test:"typeof add==='function'&&add(2,3)===5&&add(10,-4)===6"},
 {k:"b6.3",t:"True or false",x:"A function can return true or false. n % 2 === 0 asks: is n even?",task:"Finish isEven(n) so it returns true for even numbers and false for odd ones.",code:"function isEven(n) {\n  \n}",hint:"return n % 2 === 0;",test:"typeof isEven==='function'&&isEven(4)===true&&isEven(7)===false&&isEven(0)===true"},
 {k:"b6.4",t:"Guessing game judge",x:"Games are built from small functions like this one.",task:"Finish check(secret, guess): return Too low, Too high or You got it!",code:"function check(secret, guess) {\n  \n}",hint:"if (guess < secret) return \"Too low\"; ... else if ... else return \"You got it!\";",test:"typeof check==='function'&&check(5,3)==='Too low'&&check(5,9)==='Too high'&&check(5,5)==='You got it!'"},
 {k:"b6.5",type:"quiz",t:"Unit 6 quiz",qs:[
  {q:"What does return do?",o:["Sends a value back out of a function","Prints to the screen","Restarts the program"],a:0},
  {q:"In function add(a, b), what are a and b called?",o:["Parameters","Comments","Loops"],a:0},
  {q:"Why do programmers use functions?",o:["To reuse code without retyping it","To make code slower","To hide errors"],a:0}]},
 {k:"b6.6",p:1,t:"Project: times table",x:"Final project! Combine a loop, maths and joining text.",task:"Print the 7 times table: 7 x 1 = 7, 7 x 2 = 14, all the way to 7 x 10 = 70.",code:"// your project\n",hint:"for (let i = 1; i <= 10; i++) { console.log(\"7 x \" + i + \" = \" + 7 * i); }",out:["7 x 1 = 7","7 x 2 = 14","7 x 3 = 21","7 x 4 = 28","7 x 5 = 35","7 x 6 = 42","7 x 7 = 49","7 x 8 = 56","7 x 9 = 63","7 x 10 = 70"],re:"for|while"}
]}
],
c:[
{u:"Unit 1: Functions",items:[
 {k:"c1.1",t:"Return a value",x:"A function takes inputs and returns an output. return sends the answer back.",task:"Finish twice(n) so it returns n times 2.",code:"function twice(n) {\n  // return n times 2\n}",hint:"return n * 2;",test:"typeof twice==='function'&&twice(21)===42&&twice(5)===10"},
 {k:"c1.2",t:"Two parameters",x:"Functions can take several parameters.",task:"Finish area(w, h) so it returns the area of a rectangle.",code:"function area(w, h) {\n  \n}",hint:"return w * h;",test:"typeof area==='function'&&area(3,4)===12&&area(5,5)===25"},
 {k:"c1.3",t:"Return vs print",x:"console.log shows a value to a human. return hands it to other code. Functions that return are reusable.",task:"Finish max(a, b) so it RETURNS the bigger number (do not print).",code:"function max(a, b) {\n  \n}",hint:"if (a > b) { return a; } return b;",test:"typeof max==='function'&&max(3,9)===9&&max(10,2)===10&&max(4,4)===4"},
 {k:"c1.4",t:"Functions calling functions",x:"Break big jobs into small functions, then combine them.",task:"square(n) is done. Finish sumOfSquares(a, b) by reusing it.",code:"function square(n) {\n  return n * n;\n}\nfunction sumOfSquares(a, b) {\n  \n}",hint:"return square(a) + square(b);",test:"typeof sumOfSquares==='function'&&sumOfSquares(3,4)===25&&sumOfSquares(0,5)===25",re:"square\\(a\\)"},
 {k:"c1.5",t:"Arrow functions",x:"A shorter way to write a function: const triple = (n) => n * 3;",task:"Finish the arrow function triple so it returns n times 3.",code:"const triple = (n) => {\n  \n};",hint:"return n * 3;",test:"typeof triple==='function'&&triple(4)===12&&triple(0)===0",re:"=>"},
 {k:"c1.6",type:"quiz",t:"Unit 1 quiz",qs:[
  {q:"What does a function give back if it has no return?",o:["undefined","0","null"],a:0},
  {q:"Which is an arrow function?",o:["const f = (n) => n * 2;","function => f(n)","f = function n"],a:0},
  {q:"In the call f(5), the 5 is called...",o:["an argument","a comment","a loop"],a:0}]}
]},
{u:"Unit 2: Arrays",items:[
 {k:"c2.1",t:"Loop through a list",x:"An array holds many values. A loop can visit each one.",task:"Add up every number in nums and print the total.",code:"let nums = [4, 7, 10];\nlet total = 0;\n// loop through nums and add each to total\nconsole.log(total);",hint:"for (let n of nums) { total = total + n; }",out:["21"],re:"for|while|forEach|reduce"},
 {k:"c2.2",t:"Filter",x:"arr.filter(f) keeps only the items where f returns true. Example: [1,2,3].filter(n => n > 1) is [2,3].",task:"Finish evens(arr) so it returns only the even numbers.",code:"function evens(arr) {\n  \n}",hint:"return arr.filter(n => n % 2 === 0);",test:"typeof evens==='function'&&JSON.stringify(evens([1,2,3,4,5,6]))==='[2,4,6]'&&JSON.stringify(evens([1,3]))==='[]'"},
 {k:"c2.3",t:"Map",x:"arr.map(f) makes a new array by applying f to every item.",task:"Finish doubleAll(arr) so every number is doubled.",code:"function doubleAll(arr) {\n  \n}",hint:"return arr.map(n => n * 2);",test:"typeof doubleAll==='function'&&JSON.stringify(doubleAll([1,2,3]))==='[2,4,6]'&&JSON.stringify(doubleAll([]))==='[]'"},
 {k:"c2.4",t:"Longest word",x:"Keep track of the best item so far while looping.",task:"Finish longest(words) so it returns the longest word.",code:"function longest(words) {\n  \n}",hint:"let best = words[0]; loop and compare .length.",test:"typeof longest==='function'&&longest(['hi','banana','kiwi'])==='banana'&&longest(['a'])==='a'"},
 {k:"c2.5",t:"Count matches",x:"Loops can count things. Start at 0, add 1 each time you find a match.",task:"Finish count(arr, x) so it returns how many times x appears.",code:"function count(arr, x) {\n  \n}",hint:"let c = 0; for (let item of arr) { if (item === x) c++; } return c;",test:"typeof count==='function'&&count([1,2,1,3,1],1)===3&&count([],5)===0&&count(['a','b'],'b')===1"},
 {k:"c2.6",type:"quiz",t:"Unit 2 quiz",qs:[
  {q:"[1,2,3].map(n => n * 2) gives...",o:["[2,4,6]","6","[1,2,3]"],a:0},
  {q:"filter keeps...",o:["items where the test is true","every item","only the first item"],a:0},
  {q:"arr[arr.length - 1] is...",o:["the last item","the first item","an error"],a:0}]}
]},
{u:"Unit 3: Strings",items:[
 {k:"c3.1",t:"Text tools",x:"Strings have helper methods: \"hey\".toUpperCase() gives HEY and \"hey\".length gives 3.",task:"Finish shout(s) so shout(\"hey\") returns HEY!",code:"function shout(s) {\n  \n}",hint:"return s.toUpperCase() + \"!\";",test:"typeof shout==='function'&&shout('hey')==='HEY!'&&shout('')==='!'"},
 {k:"c3.2",t:"Reverse it",x:"Split a string into letters with .split(\"\"), flip with .reverse(), and join back with .join(\"\").",task:"Finish reverseText(s) so reverseText(\"hello\") gives olleh.",code:"function reverseText(s) {\n  \n}",hint:"return s.split(\"\").reverse().join(\"\");",test:"typeof reverseText==='function'&&reverseText('hello')==='olleh'&&reverseText('')===''&&reverseText('ab')==='ba'"},
 {k:"c3.3",t:"Palindromes",x:"A palindrome reads the same backwards, like racecar. Ignore capital letters.",task:"Finish isPalindrome(s). Return true or false.",code:"function isPalindrome(s) {\n  \n}",hint:"let t = s.toLowerCase(); return t === t.split(\"\").reverse().join(\"\");",test:"typeof isPalindrome==='function'&&isPalindrome('racecar')===true&&isPalindrome('hello')===false&&isPalindrome('Level')===true"},
 {k:"c3.4",t:"Count vowels",x:"You can loop over the letters of a string, and check if a letter is in another string with .includes().",task:"Finish countVowels(s) to count a, e, i, o, u.",code:"function countVowels(s) {\n  \n}",hint:"for (let ch of s.toLowerCase()) { if (\"aeiou\".includes(ch)) n++; }",test:"typeof countVowels==='function'&&countVowels('education')===5&&countVowels('sky')===0&&countVowels('AEIOU')===5"},
 {k:"c3.5",t:"Title case",x:"Split a sentence into words, change each word, then join them back with spaces.",task:"Finish title(s) so title(\"hello big world\") returns Hello Big World.",code:"function title(s) {\n  \n}",hint:"s.split(\" \").map(w => w[0].toUpperCase() + w.slice(1)).join(\" \")",test:"typeof title==='function'&&title('hello big world')==='Hello Big World'&&title('a')==='A'"},
 {k:"c3.6",type:"quiz",t:"Unit 3 quiz",qs:[
  {q:"What is \"hello\".length?",o:["5","4","6"],a:0},
  {q:"\"a-b\".split(\"-\") gives...",o:["[\"a\", \"b\"]","\"ab\"","\"a b\""],a:0},
  {q:"\"abc\".toUpperCase() gives...",o:["ABC","abc","Abc"],a:0}]}
]},
{u:"Unit 4: Objects",items:[
 {k:"c4.1",t:"Objects",x:"An object groups facts: let car = { color: \"red\", wheels: 4 }; Read one with car.color.",task:"Make an object called pet with a text name and a number age. Print a sentence about it.",code:"// let pet = { ... };\n",hint:"let pet = { name: \"Milo\", age: 3 };  console.log(pet.name + \" is \" + pet.age);",test:"typeof pet==='object'&&typeof pet.name==='string'&&typeof pet.age==='number'",ck:function(L){return L.length>0}},
 {k:"c4.2",t:"Change a property",x:"You can change an object: player.score = player.score + 10;",task:"Add 50 to Ava's score, then print: Ava has 50 points",code:"let player = { name: \"Ava\", score: 0 };\n",hint:"player.score = player.score + 50; console.log(player.name + \" has \" + player.score + \" points\");",out:["Ava has 50 points"],re:"player\\.score"},
 {k:"c4.3",t:"List of objects",x:"Real data is often an array of objects. Loop through it and read each item's properties.",task:"Print the name of every student with a grade of 80 or more.",code:"let students = [\n  { name: \"Mia\", grade: 92 },\n  { name: \"Leo\", grade: 67 },\n  { name: \"Zoe\", grade: 85 }\n];\n",hint:"for (let s of students) { if (s.grade >= 80) console.log(s.name); }",out:["Mia","Zoe"],re:"for|filter|forEach"},
 {k:"c4.4",t:"Average",x:"Combine a loop with objects to calculate something.",task:"Finish average(students) so it returns the mean of the grade values.",code:"function average(students) {\n  \n}",hint:"Add every s.grade into total, then divide by students.length.",test:"typeof average==='function'&&average([{grade:80},{grade:100}])===90&&average([{grade:50}])===50"},
 {k:"c4.5",t:"Word counter",x:"An object can be a tally: counts[\"a\"] = 2. Check if a key exists with counts[w] || 0.",task:"Finish wordCount(text) so wordCount(\"a b a\") gives { a: 2, b: 1 }.",code:"function wordCount(text) {\n  let counts = {};\n  \n  return counts;\n}",hint:"for (let w of text.split(\" \")) { counts[w] = (counts[w] || 0) + 1; }",test:"typeof wordCount==='function'&&JSON.stringify(wordCount('a b a'))==='{\"a\":2,\"b\":1}'&&JSON.stringify(wordCount('go go go'))==='{\"go\":3}'"},
 {k:"c4.6",type:"quiz",t:"Unit 4 quiz",qs:[
  {q:"How do you read the name of obj = { name: \"Z\" }?",o:["obj.name","obj(name)","name.obj"],a:0},
  {q:"students[0].grade means...",o:["The grade of the first student","The first grade of everyone","An error"],a:0},
  {q:"JSON.stringify does what?",o:["Turns a value into text","Deletes a value","Sorts an array"],a:0}]}
]},
{u:"Unit 5: Algorithms",items:[
 {k:"c5.1",t:"FizzBuzz",x:"A famous interview puzzle. Check the hardest case (multiple of 3 AND 5) first.",task:"Print 1 to 15. Print Fizz for multiples of 3, Buzz for multiples of 5, FizzBuzz for both.",code:"for (let i = 1; i <= 15; i++) {\n  \n}",hint:"if (i % 15 === 0) ... else if (i % 3 === 0) ... else if (i % 5 === 0) ... else ...",out:["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"],re:"%"},
 {k:"c5.2",t:"Prime numbers",x:"A prime is only divisible by 1 and itself. 1 is not prime. Test dividing by numbers up to n - 1.",task:"Finish isPrime(n) to return true or false.",code:"function isPrime(n) {\n  \n}",hint:"if (n < 2) return false; for (let i = 2; i < n; i++) { if (n % i === 0) return false; } return true;",test:"typeof isPrime==='function'&&isPrime(7)===true&&isPrime(2)===true&&isPrime(1)===false&&isPrime(9)===false&&isPrime(13)===true&&isPrime(15)===false"},
 {k:"c5.3",t:"Factorial",x:"5! = 5 x 4 x 3 x 2 x 1 = 120. By definition 0! is 1.",task:"Finish factorial(n) using a loop.",code:"function factorial(n) {\n  \n}",hint:"let r = 1; for (let i = 2; i <= n; i++) { r = r * i; } return r;",test:"typeof factorial==='function'&&factorial(5)===120&&factorial(0)===1&&factorial(1)===1&&factorial(6)===720"},
 {k:"c5.4",t:"Recursion",x:"A recursive function calls itself. It needs a base case to stop. The Fibonacci sequence: 0, 1, 1, 2, 3, 5, 8... each number is the sum of the two before it.",task:"Finish fib(n) using recursion (fib calls fib).",code:"function fib(n) {\n  // base case: fib(0) is 0 and fib(1) is 1\n  \n}",hint:"if (n < 2) return n; return fib(n - 1) + fib(n - 2);",test:"typeof fib==='function'&&fib(10)===55&&fib(0)===0&&fib(1)===1&&fib(7)===13",ck:function(L,c){return (c.match(/fib\(/g)||[]).length>=3}},
 {k:"c5.5",t:"Sorting numbers",x:"arr.sort() sorts as TEXT by default, so [10, 9, 1] becomes [1, 10, 9]! Give it a compare function: (a, b) => a - b.",task:"Finish sortNumbers(arr) so numbers are in ascending order.",code:"function sortNumbers(arr) {\n  \n}",hint:"return arr.slice().sort((a, b) => a - b);",test:"typeof sortNumbers==='function'&&JSON.stringify(sortNumbers([5,2,9,1]))==='[1,2,5,9]'&&JSON.stringify(sortNumbers([10,9,1]))==='[1,9,10]'"},
 {k:"c5.6",type:"quiz",t:"Unit 5 quiz",qs:[
  {q:"A function that calls itself is called...",o:["recursive","static","a loop"],a:0},
  {q:"Recursion needs...",o:["a base case that stops it","a for loop","a global variable"],a:0},
  {q:"[10, 9, 1].sort() with no compare function gives...",o:["[1, 10, 9] (sorted as text)","[1, 9, 10]","[10, 9, 1]"],a:0}]}
]},
{u:"Unit 6: Real projects",items:[
 {k:"c6.1",p:1,t:"Project: bank account",x:"Objects can hold both data and functions (methods).",task:"Finish makeAccount(). It returns an object with balance (starts 0), deposit(n), and withdraw(n). withdraw returns false and changes nothing if there isn't enough money.",code:"function makeAccount() {\n  return {\n    balance: 0,\n    deposit: function (n) {\n      \n    },\n    withdraw: function (n) {\n      \n    }\n  };\n}",hint:"Inside methods use this.balance. In withdraw: if (n > this.balance) return false;",test:"typeof makeAccount==='function'&&(function(){var a=makeAccount();a.deposit(100);var ok=a.withdraw(30);var r=a.withdraw(500);return ok!==false&&a.balance===70&&r===false})()"},
 {k:"c6.2",p:1,t:"Project: to-do list",x:"A to-do list is an array of objects, each with text and done.",task:"Finish addTodo(list, text) (adds {text, done:false}), completeTodo(list, i) (sets done true) and pending(list) (returns how many are not done).",code:"function addTodo(list, text) {\n  \n}\nfunction completeTodo(list, i) {\n  \n}\nfunction pending(list) {\n  \n}",hint:"list.push({ text: text, done: false }); list[i].done = true; and loop or filter for done === false.",test:"typeof addTodo==='function'&&(function(){var l=[];addTodo(l,'a');addTodo(l,'b');addTodo(l,'c');completeTodo(l,1);return l.length===3&&l[1].done===true&&l[0].done===false&&pending(l)===2})()"},
 {k:"c6.3",p:1,t:"Project: tic-tac-toe",x:"The board is an array of 9 items: indexes 0-2 are the top row, 3-5 the middle, 6-8 the bottom. A line wins if all three are the same player.",task:"Finish winner(board): return X or O if that player has three in a line, otherwise none.",code:"function winner(board) {\n  let lines = [\n    [0,1,2],[3,4,5],[6,7,8],\n    [0,3,6],[1,4,7],[2,5,8],\n    [0,4,8],[2,4,6]\n  ];\n  \n}",hint:"for (let [a, b, c] of lines) { if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a]; } return \"none\";",test:"typeof winner==='function'&&winner(['X','X','X','','','','','',''])==='X'&&winner(['O','','X','O','X','','O','',''])==='O'&&winner(['X','O','X','O','X','O','O','X','O'])==='none'"},
 {k:"c6.4",p:1,t:"Project: rock paper scissors",x:"Rock beats scissors, scissors beats paper, paper beats rock.",task:"Finish rps(a, b): return win if player a beats b, lose if b beats a, or draw.",code:"function rps(a, b) {\n  \n}",hint:"Store what each move beats in an object: { rock: \"scissors\", ... }",test:"typeof rps==='function'&&rps('rock','scissors')==='win'&&rps('rock','paper')==='lose'&&rps('paper','paper')==='draw'&&rps('scissors','paper')==='win'&&rps('paper','scissors')==='lose'"},
 {k:"c6.5",p:1,t:"Final project: secret code",x:"A Caesar cipher shifts every letter along the alphabet. With a shift of 1: a becomes b, z wraps round to a. Use ch.charCodeAt(0) (letter to number) and String.fromCharCode(n) (number to letter). a is 97.",task:"Finish encode(text, shift) for lowercase letters. Keep spaces and anything else unchanged.",code:"function encode(text, shift) {\n  let result = \"\";\n  for (let ch of text) {\n    // shift letters, keep everything else\n  }\n  return result;\n}",hint:"if (ch >= \"a\" && ch <= \"z\") { let n = (ch.charCodeAt(0) - 97 + shift) % 26; result += String.fromCharCode(97 + n); } else { result += ch; }",test:"typeof encode==='function'&&encode('abc',1)==='bcd'&&encode('xyz',3)==='abc'&&encode('hi there',2)==='jk vjgtg'"},
 {k:"c6.6",type:"quiz",t:"Final quiz",qs:[
  {q:"What makes code easier to look after?",o:["Small functions with clear names","One giant function","No names or comments"],a:0},
  {q:"What is a good way to find a bug?",o:["Test small pieces and print values","Rewrite everything","Ignore it"],a:0},
  {q:"Which data fits a to-do list best?",o:["An array of objects","A single number","A boolean"],a:0}]}
]}
]
};
