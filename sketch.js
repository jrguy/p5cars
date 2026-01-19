let rect1 = [100, 0, 600, 300];
let rect2 = [0, 400, 500, 200];
let rects = [rect1, rect2]

function setup() {
    createCanvas(600, 600);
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

    if( checkIfInRects() ){
        // console.log(" came back true ");
        //white circles drawn at mouse position
        fill(0);
        // circle(mouseX, mouseY, 40); 
    } else {
        // console.log(" came back false ");
        fill(255);
        // circle(mouseX, mouseY, 40); 
    }
    circle(mouseX, mouseY, 40);  
}

function checkIfInRects() {
    let found = false;
    rects.forEach((item) => {
        // console.log(" IN RECTS " + (item[0] <= mouseX && mouseX <= item[1] ));
        if(item[0] <= mouseX && mouseX <= item[2] && item[1] <= mouseY && mouseY <= (item[1]+item[3])) {
            // console.log(" IN RECTS ");
            found = true;
        }
    });
    return found;
}