let sizeW, sizeH, numShapes,x,y;
let centerX, centerY; 
let xDir, yDir;        
let range = 20; 
let angle = 0; 

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  rectMode(CENTER);
  numShapes = 50;
  sizeW = width/numShapes;
  sizeH = height/ numShapes;

  x = width / 2;
  y = height / 2;

  centerX = width / 2;
  centerY = height / 2;

  xDir = random(-1, 1);
  yDir = random(-1, 1);
  
}

function draw() {
background(238,133,193);

for (let i = numShapes; i > 0; i--)

{
  let offSetX = 4;
  let offSetY = 1;

     fill(10+15*i,15+21*i,1+5*i);
      strokeWeight(0.05);
      translate (x,y);
      rotate(angle);
      angle+=0.0001;
      circle(x+offSetX*i,y+offSetY*i,sizeW*i,sizeH*i);
}
x += xDir;
  y += yDir;


  let distFromCenter = dist(x, y, centerX, centerY);
  if (distFromCenter > range) {
  
    let angle = atan2(y - centerY, x - centerX);
    x = centerX + cos(angle) * range; 
    y = centerY + sin(angle) * range;

 
    xDir = -xDir;
    yDir = -yDir;


  }

}




