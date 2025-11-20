//all the data
let data = [
    {
       name : 'Introduction',
       lessons : [
        {
            name:'What is programming? (1)',
            questions:[
                {
                    answer:'I want to play with it!',
                    type:'choose'
                }
            ]
        },
        {
            name:'What is programming? (2)',
            questions:[
                {
                    answer:'More than 100 types',
                    type:'choose'
                }
            ]
        },
        {
            name:'How to use an editor',
            questions:[
                {
                    answer:`console.log("Hello");`,
                    type:'essay'
                },
                {
                    answer:`console.log("Good morning");`,
                    type:'essay'
                }
            ]
        },
        {
            name:'Console',
            questions:[
                {
                    answer:`Editor`,
                    type:'choose'
                },
                {
                    answer:`console.log("Good evening");`,
                    type:'essay'
                },
                {
                    answer:`console.log("Good night");`,
                    type:'essay'
                },
                {
                    answer:`console.log("Good luck");`,
                    type:'essay'
                }
            ]
        },
        {
            name:'Comment',
            questions:[
                {
                    answer:`//When executed, the text is output to the console.
console.log("Hello");`,
                    type:'essay'
                }
            ]
        },
        {
            name:'Comment out',
            questions:[
                {
                    answer:`//Greetings for the day.
console.log("Good morning");
console.log("Hello");
console.log("Good evening");`,
                    type:'essay'
                },
                {
                    answer:`console.log("Eggs");
//console.log("Apple");
console.log("Milk");`,
                    type:'essay'
                },
                {
                    answer:`console.log("Lion");
//console.log("Fish");
console.log("Elephant");
console.log("Giraffe");`,
                    type:'essay'
                },
                {
                    answer:`Yes, perfect.`,
                    type:'choose'
                }
            ]
        },
        {
            name:'Review',
            questions:[
                {
                    answer:`console.log("Hello");`,
                    type:'choose'
                },
                {
                    answer:`console.log("Good morning");`,
                    type:'essay'
                },
                {
                    answer:`console.log("Programming");`,
                    type:'essay'
                },
                {
                    answer:`console.log("Hello");`,
                    type:'essay'
                },
                {
                    answer:`//Write your comments here.`,
                    type:'choose'
                },
                {
                    answer:`console.log("Hello.");
console.log("My name is");
//console.log("Rick.");
console.log("Cody.");`,
                    type:'essay'
                }
            ]
        },
       ],
    },
    {
        name : 'Calculations and Strings',
       lessons : [
        {
            name:'How to output to the console',
            questions:[
                {
                    answer:'Of course!',
                    type:'choose'
                },
                {
                    answer:`console.log("Let's calculate.");`,
                    type:'essay'
                },
                {
                    answer:'console.log("1+1");',
                    type:'essay'
                },
                {
                    answer:'console.log(1+1);',
                    type:'essay'
                },
                {
                    answer:'console.log(1400+3600);',
                    type:'essay'
                }
            ]
        },
        {
            name:'Calculation methods',
            questions:[
                {
                    answer:'console.log(432+345);',
                    type:'essay'
                },
                {
                    answer:'console.log(100-50);',
                    type:'essay'
                },
                {
                    answer:'console.log(5*6);',
                    type:'essay'
                },
                {
                    answer:'console.log(10/5);',
                    type:'essay'
                },
                {
                    answer:'console.log(10000000000*10000000000);',
                    type:'essay'
                }
            ]
        },
        {
            name:'Consolidation(1)',
            questions:[
                {
                    answer:'console.log("Set of 2 coffees " + (250 * 2) + " codycoins");',
                    type:'complete',
                    cmplt:['+','+']
                },
                {
                    answer:'console.log("Set of 2 coffees " + (250 * 2) + " codycoins");',
                    type:'complete',
                    cmplt:['(250 * 2)']
                }
            ]
        },
        {
            name:'Consolidation(2)',
            questions:[
                {
                    answer:`console.log("Set of 2 coffees " + (250 * 2) + " codycoins");
console.log("Set of 3 coffees " + (250 * 3) + " codycoins");`,
                    type:'complete',
                    cmplt:['+ (250 * 3) +']
                },
                {
                    answer:'console.log("One muffin " + (320 * 1) + " codycoins");',
                    type:'complete',
                    cmplt:['+ (320 * 1) +']
                },
                {
                    answer:'console.log("Two muffins " + (320 * 2) + " codycoins");',
                    type:'complete',
                    cmplt:['+ (320 * 2) +']
                },
                {
                    answer:`It's so fun!`,
                    type:'choose'
                },
            ]
        },
        {
            name:'Review',
            questions:[
                {
                    answer:`console.log(50 + 100);`,
                    type:'choose'
                },
                {
                    answer:`/`,
                    type:'choose'
                },
                {
                    answer:`console.log(19+40);`,
                    type:'essay'
                },
                {
                    answer:`console.log(7-2);`,
                    type:'essay'
                },
                {
                    answer:`console.log(15/5);`,
                    type:'essay'
                },
                {
                    answer:`console.log("Today is the 17th.7 days ago was the " + (17 - 7) + "th.");`,
                    type:'essay'
                },
                {
                    answer:`console.log("The answer is "+ (2 * 5) + ".");`,
                    type:'essay'
                },
            ]
        },
        ]
    },
    {
        name:'Variables',
        lessons:[
            {
                name:'Declarations and Assignments',
                questions:[
                    {
                        answer:`let fish;
fish = 0;
fish = fish + 3;
fish = fish + 7;
console.log(fish);`,
                        type:'complete',
                        cmplt:['console.log(fish);']
                    },
                    {
                        answer:`let fish;
fish = 0;
fish = fish + 3;
fish = fish + 7;
console.log("fish");`,
                        type:'complete',
                        cmplt:['console.log("fish");']
                    }
                ]
            },
            {
                name:'Variable practice',
                questions:[
                    {
                        answer:`let fish;
fish = 0;
fish = fish + 8;
fish = fish + 12;
console.log(fish);`,
                        type:'essay'
                    },
                    {
                        answer:`let apple;
apple = 0;
apple = apple + 5;
apple = apple + 8;
console.log(apple);`,
                        type:'essay'
                    },
                    {
                        answer:`let allowance;
allowance = 700;
allowance = allowance + 1500;
console.log(allowance);`,
                        type:'essay'
                    }
                ]
            },
            {
                name:'Review',
                questions:[
                    {
                        answer:'let score;',
                        type:'choose'
                    },
                    {
                        answer:'console.log(score);',
                        type:'choose'
                    },
                    {
                        answer:'let number;',
                        type:'essay'
                    },
                    {
                        answer:`let number;
number = 100;`,
                        type:'essay'
                    },
                    {
                        answer:`let number;
number = 10;
console.log(number);`,
                        type:'essay'
                    },
                    {
                        answer:`let number;
number = 3;
number = number + 10;
console.log(number);`,
                        type:'essay'
                    },
                ]
            }
        ]
    },
    {
        name:'Comprehension Check',
        lessons:[
            {
                name:'Review from 1 to 3',
                questions:[
                    {
                        answer:`//Write the program on the line below.
console.log("Good evening");`,
                        type:'essay'
                    },
                    {
                        answer:`console.log("Bread and coffee for " + (200 + 150) + " codycoins");`,
                        type:'complete',
                        cmplt:['+ (200 + 150) +']
                    },
                    {
                        answer:`let num;
num = 2;
num = num + 8;
console.log(num);`,
                        type:'essay'
                    }
                ]
            },
            {
                name:'Midterm Test',
                questions:[
                    {
                        answer:`console.log("Hello");`,
                        type:'choose'
                    },
                    {
                        answer:`console.log("Hello");`,
                        type:'essay'
                    },
                    {
                        answer:`//Leave this text.
console.log("Make the first line a comment.");`,
                        type:'essay'
                    },
                    {
                        answer:`console.log(5 + 7);`,
                        type:'choose'
                    },
                    {
                        answer:`*`,
                        type:'choose'
                    },
                    {
                        answer:`console.log("The answer is "+3 * 5+".");`,
                        type:'essay'
                    },
                    {
                        answer:`let number;`,
                        type:'choose'
                    },
                    {
                        answer:`let num;
num = 5;
console.log(num);`,
                        type:'essay'
                    }
                ]
            }
        ]
    },
    {
        name:'If statement',
        lessons:[
            {
                name:'How to write variables',
                questions:[
                    {
                        answer:`let fish;
fish = 0;
console.log(fish);`,
                        type:'essay'
                    },
                    {
                        answer:`let fish = 0;
console.log(fish);`,
                        type:'essay'
                    },
                    {
                        answer:`let apple = 0;
apple = apple + 10;
console.log(apple);`,
                        type:'essay'
                    },
                ]
            },
            {
                name:'If statement',
                questions:[
                    {
                        answer:`World history`,
                        type:'choose'
                    },
                    {
                        answer:`let science = 80;
if (science == 100){console.log("Increased allowance!");}`,
                        type:'complete',
                        cmplt:['80']
                    }
                ]
            },
            {
                name:'Practice if statement',
                questions:[
                    {
                        answer:`let science = 100;
if(science == 100){console.log("Increased allowance!");}`,
                        type:'complete',
                        cmplt:['if(science == 100)']
                    },
                    {
                        answer:`let science = 100;
if (science == 100){console.log("Increased allowance!");}`,
                        type:'complete',
                        cmplt:['{console.log("Increased allowance!");}']
                    },
                    {
                        answer:`let science = 100;
if (science == 100){console.log("Increased allowance!");}`,
                        type:'essay'
                    },
                    {
                        answer:`let science = 100;
if(science == 100){console.log("Increased allowance!");}`,
                        type:'essay'
                    },
                    {
                        answer:`let math = 100;
if(math == 100){console.log("Get a reward");}`,
                        type:'essay'
                    }
                ]
            },
            {
                name:'How if statements work',
                questions:[
                    {
                        answer:`true`,
                        type:'choose'
                    },
                ]
            },
            {
                name:'Review',
                questions:[
                    {
                        answer:`let num = 5;
console.log(num);`,
                        type:'essay'
                    },
                    {
                        answer:`if (conditional){processing}`,
                        type:'choose'
                    },
                    {
                        answer:`num == 50`,
                        type:'choose'
                    },
                    {
                        answer:`let num = 100;
if(num == 100){console.log("Correct");}`,
                        type:'essay'
                    },
                    {
                        answer:`false`,
                        type:'choose'
                    }
                ]
            },
        ]
    },
    {
        name:'If - else statements',
        lessons:[
            {
                name:'if-else statement',
                questions:[
                    {
                        answer:`I am confident`,
                        type:'choose'
                    },
                    {
                        answer:`let science = 100;
if(science == 100){console.log("Increased allowance!");}`,
                        type:'essay'
                    },
                    {
                        answer:`let science = 80;
if (science == 100){console.log("Increased allowance!");}
else{console.log("Weeding the garden");}`,
                        type:'complete',
                        cmplt:['else{console.log("Weeding the garden");}']
                    },
                    {
                        answer:`let math = 80;
if (math == 100){console.log("Get reward");}
else{console.log("No reward");}`,
                        type:'complete',
                        cmplt:['else{console.log("No reward");}']
                    }
                ]
            },
            {
                name:'Practice if-else statements',
                questions:[
                    {
                        answer:`let egg = 10;
if(egg == 0){console.log("Let's go buy some.");}
else{console.log("I still have some.");}`,
                        type:'complete',
                        cmplt:['if(egg == 0)','else']
                    },
                    {
                        answer:`let num = 777;
if(num == 777){console.log("lucky");}
else{console.log("better luck next time");}`,
                        type:'essay'
                    }
                ]
            },
            {
                name:'Operator (1)',
                questions:[
                    {
                        answer:`let math = 30;
if (math <= 50){console.log("Add homework");}
else {console.log("No homework!");}`,
                        type:'essay'
                    },
                    {
                        answer:`let word = 60;
if (word >= 70){console.log("pass");}
else {console.log("fail");}`,
                        type:'complete',
                        cmplt:['word >= 70']
                    }
                ]
            },
            {
                name:'Operator (2)',
                questions:[
                    {
                        answer:`let height = 91;
if (height > 130){console.log("Can ride");}
else {console.log("Cannot ride");}`,
                        type:'complete',
                        cmplt:['height > 130']
                    },
                    {
                        answer:`let height = 91;
if (height < 80){console.log("Cannot ride");}
else {console.log("Can ride");}`,
                        type:'complete',
                        cmplt:['height < 80']
                    },
                    {
                        answer:`let age = 15;
if(age <= 16){console.log("No entry");}
else{console.log("Entry allowed");}`,
                        type:'essay'
                    },
                    {
                        answer:`let age = 15;
if(age >= 60){console.log("Cannot jump");}
else{console.log("Can jump");}`,
                        type:'essay'
                    }
                ]
            },
            {
                name:'Review',
                questions:[
                    {
                        answer:`if (conditional){A}
else{B}`,
                        type:'choose'
                    },
                    {
                        answer:`let num = 5;
if(num == 10){console.log("Win");}
else{console.log("Lose");}`,
                        type:'essay'
                    },
                    {
                        answer:`num <= 80`,
                        type:'choose'
                    },
                    {
                        answer:`num > 30`,
                        type:'choose'
                    },
                    {
                        answer:`let score = 80;
if (score >= 60){console.log("Pass");}
else {console.log("Fail");}`,
                        type:'complete',
                        cmplt:['score >= 60']
                    }
                ]
            }
        ]
    },
    {
        name:'Else if',
        lessons:[
            {
                name:'else if statements',
                questions:[
                    {
                        answer:`let num = 2;
if (num == 1){console.log("New bicycle");}
else if (num == 2){console.log("Pair of tickets to the aquarium");}`,
                        type:'essay'
                    },
                ]
            },
            {
                name:'else if practice (1)',
                questions:[
                    {
                        answer:`let num = 3;
if (num == 1){console.log("New bicycle");}
else if (num == 2){console.log("Pair of tickets to the aquarium");}
else if(num == 3){console.log("10 bags of potato chips");}`,
                        type:'essay'
                    },
                    {
                        answer:`let num = 4;
if (num == 1){console.log("New bicycle");}
else if (num == 2){console.log("Pair of tickets to the aquarium");}
else if (num == 3){console.log("10 bags of potato chips");}
else if (num == 4){console.log("Illustrated book of sea creatures");}`,
                        type:'essay'
                    },
                    {
                        answer:`let num = 10;
if (num == 1){console.log("New bicycle");}
else if (num == 2){console.log("Pair of tickets to the aquarium");}
else if (num == 3){console.log("10 bags of potato chips");}
else if (num == 4){console.log("Illustrated book of sea creatures");}
else{console.log("Stickers");}`,
                        type:'essay'
                    }
                ]
            },
            {
                name:'else if practice (2)',
                questions:[
                    {
                        answer:`let people = 3;
if (people == 2){console.log("10% off");}
else if (people >= 3){console.log("20% off");}
else {console.log("retail price");}`,
                        type:'essay'
                    },
                    {
                        answer:`let egg = 2;
if (egg == 0){console.log("I have to go buy more eggs");}
else if(egg <= 3){console.log("I'm almost out of eggs");}
else {console.log("I still have eggs");}`,
                        type:'complete',
                        cmplt:[`else if(egg <= 3){console.log("I'm almost out of eggs");}`]
                    },
                    {
                        answer:`"Less than or equal to 10" is output.`,
                        type:'choose'
                    }
                ]
            },
            {
                name:'Review',
                questions:[
                    {
                        answer:`if (conditional){A}
else if (conditional){B}`,
                        type:'choose'
                    },
                    {
                        answer:`let num = 2;
if (num == 1){console.log("One");}
else if(num ==2){console.log("Two");}`,
                        type:'essay'
                    },
                    {
                        answer:`let score = 82;
if (score == 100){console.log("Perfect score");}
else if(score >= 80){console.log("Pass");}`,
                        type:'essay'
                    },
                    {
                        answer:`Pass`,
                        type:'choose'
                    },
                    {
                        answer:`let egg = 5;
if(egg == 0){console.log("No stock");}
else if(egg <= 3){console.log("Low stock");}
else{console.log("In stock");}`,
                        type:'essay'
                    }
                ]
            },
        ]
    },
    {
        name:'Comprehension Check',
        lessons:[
            {
                name:'Review from 5 to 7',
                questions:[
                    {
                        answer:`let science = 100;
if(science == 100){console.log("The reward is a cake");}`,
                        type:'essay'
                    },
                    {
                        answer:`"false"`,
                        type:'choose'
                    },
                    {
                        answer:`let science = 80;
if (science == 100){console.log("The reward is a cake");}
else{console.log("No reward");}`,
                        type:'essay'
                    },
                    {
                        answer:`let test = 30;
if(test <= 50){console.log("Homework");}
else {console.log("No homework");}`,
                        type:'complete',
                        cmplt:['if(test <= 50){console.log("Homework");}']
                    },
                    {
                        answer:`let test = 77;
if(test == 100){console.log("Perfect score");}
else if(test >= 75){console.log("Pass");}
else{console.log("Make-up exam");}`,
                        type:'essay'
                    }
                ]
            },
            {
                name:'Midterm Test',
                questions:[
                    {
                        answer:`let num = 7;
if(num == 7){console.log("Correct");}`,
                        type:'essay'
                    },
                    {
                        answer:`true`,
                        type:'choose'
                    },
                    {
                        answer:`let score = 70;
if(score >= 60){console.log("Pass");}
else{console.log("Fail");}`,
                        type:'complete',
                        cmplt:['score >= 60']
                    },
                    {
                        answer:`num < 20`,
                        type:'choose'
                    },
                    {
                        answer:`let num = 100;
if(num == 100){console.log("correct");}
else{console.log("miss");}`,
                        type:'essay'
                    },
                    {
                        answer:`So close`,
                        type:'choose'
                    },
                    {
                        answer:`let num = 4;
if (num <= 3){console.log("A");}
else if (num >= 6){console.log("B");}
else{console.log("C");}`,
                        type:'complete',
                        cmplt:['num <= 3','num >= 6','else']
                    }
                ]
            },
        ]
    },
    {
        name:'Logical operator',
        lessons:[
            {
                name:'logical operator',
                questions:[
                    {
                        answer:`let numberOfPeople = 3;
let fee = 3500;
if (numberOfPeople >= 2 && fee >= 3000){console.log("20% off");}`,
                        type:'complete',
                        cmplt:['numberOfPeople >= 2 && fee >= 3000']
                    },
                    {
                        answer:`let numberOfPeople = 3;
let fee = 3500;
if (numberOfPeople >= 2 && fee >= 3000){console.log("20% off");}`,
                        type:'complete',
                        cmplt:['numberOfPeople >= 2 && fee >= 3000']
                    }
                ]
            },
            {
                name:'Use of logical operators',
                questions:[
                    {
                        answer:`ampersand`,
                        type:'choose'
                    },
                    {
                        answer:`Vertical bar`,
                        type:'choose'
                    },
                    {
                        answer:`let numberOfPeople = 2;
let fee = 3500;
if(numberOfPeople >= 2 && fee >= 3000){console.log("Free mug");}`,
                        type:'essay'
                    },
                    {
                        answer:`let age = 15;
if (age <= 12 || age >= 65){console.log("30% off");}`,
                        type:'essay'
                    }
                ]
            },
            {
                name:'',
                questions:[
                    {
                        answer:`A && B`,
                        type:'choose'
                    },
                    {
                        answer:`A || B`,
                        type:'choose'
                    },
                    {
                        answer:`Regular Price`,
                        type:'choose'
                    },
                    {
                        answer:`let a = 5;
let b = 10;
if (a == 5 || b == 10){console.log("Condition met");}`,
                        type:'complete',
                        cmplt:['a == 5 || b == 10']
                    },
                    {
                        answer:`let a = 4;
let b = 3;
if (a >= 2 && b >= 3){console.log("Condition met");}`,
                        type:'complete',
                        cmplt:['a >= 2 && b >= 3']
                    }
                ]
            }
        ]
    },
    {
        name:'Iterative operation',
        lessons:[
            {
                name:'newline (e.g. in a program)',
                questions:[
                    {
                        answer:``,
                        type:'essay'
                    },
                    {
                        answer:``,
                        type:'essay'
                    }
                ]
            },
            {
                name:'',
                questions:[
                    {
                        answer:``,
                        type:'essay'
                    },
                ]
            },
            {
                name:'',
                questions:[
                    {
                        answer:``,
                        type:'essay'
                    },
                ]
            },
            {
                name:'',
                questions:[
                    {
                        answer:``,
                        type:'essay'
                    },
                ]
            },
            {
                name:'',
                questions:[
                    {
                        answer:``,
                        type:'essay'
                    },
                ]
            },
            {
                name:'',
                questions:[
                    {
                        answer:``,
                        type:'essay'
                    },
                ]
            }
        ]
    },
    {
        name:'',
        lessons:[
            {
                name:'',
                questions:[
                    {
                        answer:``,
                        type:'essay'
                    },
                ]
            },
        ]
    }
];
//getting containers
let chapters_cont = document.getElementById("chapters");
let lessons_cont = document.getElementById("lessons");
let answers_cont = document.getElementById("answers");
// let display = document.getElementById("display");
//spawning in all the chapters
for(let i = 0; i < data.length; i++){
    chapters_cont.innerHTML += 
    `
    <div class="chapter">
        <div class="chapter-num">`+(i + 1)+`</div>
        <div class="chapter-name">`+ data[i].name +`</div>
    </div>
    `
}
//putting the chapters into a variable
let chapters = document.getElementsByClassName("chapter");
//spawning in all the lessons
for(let i = 0; i < chapters.length; i++){
    chapters[i].addEventListener('click',()=>{
        lessons_cont.style.display = "flex";
        answers_cont.style.display = "none";
        //clear the display to avoid clutter
        clear_display();
        //add all the lessons
        for(let j = 0; j < data[i].lessons.length; j++){
            lessons_cont.innerHTML += 
            `<div class="lesson" onclick="show_answers(` + i + `,` + j +`);">
                <div class="lesson-num">`+(j + 1)+`</div><div class="lesson-name">`+ data[i].lessons[j].name +`</div>
            </div>`
        }
    });
}
function show_answers(current_chapter,current_lesson){
        //add the functionality of spawning answers when clicking the lesson
        clear_display();
        lessons_cont.style.display = "none";
        answers_cont.style.display = "flex";
        for(let i = 0; i < data[current_chapter].lessons[current_lesson].questions.length; i++){
            let btn = ``;
            let cmplt = ``;
            switch(data[current_chapter].lessons[current_lesson].questions[i].type){
                case "essay":
                    btn = `<div class = "answer-copy" onclick='copy_answer(this);'>Copy</div>`;
                break;
                case "complete":
                    cmplt = "Completion:"
                    for(let j = 0;j < data[current_chapter].lessons[current_lesson].questions[i].cmplt.length; j++){
                        cmplt += 
                        `
                        <div class = "completion-cont">
                            <div class = "answer-completion-num">`+ (j + 1) +`:</div>
                            <div class = "answer-completion">` + data[current_chapter].lessons[current_lesson].questions[i].cmplt[j] + `</div>
                            <div class = "answer-copy" onclick='copy_answer(this);'>Copy</div>
                        </div>
                        `
                    }
                break;
            }
            answers_cont.innerHTML+=
            `<div class = "answer">
                <div class = "answer-title">Question ` + (i + 1) + `<span class = "answer-type">(` + data[current_chapter].lessons[current_lesson].questions[i].type + `)</span></div>
                <pre class = "answer-data">`+  data[current_chapter].lessons[current_lesson].questions[i].answer +`</pre>
                `+btn+`
                `+cmplt+`
            </div>`
        }
}
function copy_answer(button){
    navigator.clipboard.writeText(button.previousSibling.previousSibling.innerHTML);
}
//function to clear the display
function clear_display(){
    lessons_cont.innerHTML = "";
    answers_cont.innerHTML = "";
}