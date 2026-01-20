let rect1 = [100, 0, 600, 300];
let rect2 = [0, 400, 500, 200];
let rects = [rect1, rect2]

let car1; 

function setup() {
    createCanvas(600, 600);

    car1 = new Car(50, 50, 200, 200);

}
function draw() {
    background(220);

    strokeWeight(1);//outline thickness

    fill("green");

    rect(rect1[0], rect1[1], rect1[2], rect1[3]);

    rect(rect2[0], rect2[1], rect2[2], rect2[3]);

    //when mouse button is pressed, circles turn black
    if (mouseIsPressed === true) {
        fill(0);
    } else {
        fill(255);
    }

    car1.draw();
    car1.move();

    // if( checkIfInRects() ){
    //     // console.log(" came back true ");
    //     //white circles drawn at mouse position
    //     fill(0);
    //     // circle(mouseX, mouseY, 40); 
    // } else {
    //     // console.log(" came back false ");
    //     fill(255);
    //     // circle(mouseX, mouseY, 40); 
    // }
    // circle(mouseX, mouseY, 40);  
}

function checkIfInRects(x, y) {
    let found = false;
    rects.forEach((item) => {
        // console.log(" IN RECTS " + (item[0] <= mouseX && mouseX <= item[1] ));
        if(item[0] <= x && x <= item[2] && item[1] <= y && y <= (item[1]+item[3])) {
            // console.log(" IN RECTS ");
            found = true;
        }
    });
    return found;
}

class Car {
    constructor(x, y, goalX, goalY) {
    this.x = x;
    this.y = y;
    this.size = 40;
    this.goalX = goalX; 
    this.goalY = goalY;
    }

    draw() {
        circle(this.x, this.y, this.size);  
    }

    move() {
        if(this.x != this.goalX && this.y != this.goalY){
            let targetX = this.x + 1;
            let targetY = this.y + 1;
            if( checkIfInRects(targetX, targetY)){
                targetX = this.x - 1;
            }
            this.x = targetX;
            this.y = targetY;
        }
    }
}