/*
 * Snooker Game Design and Implementation
 *
 * This Snooker game application is designed with a focus on realistic physics and user-friendly interaction.
 * The game uses Matter.js for the physics engine to simulate realistic collisions, friction, and ball movements.
 *
 * Mouse-Based Cue Function:
 * The cue function in this game is controlled entirely by mouse interactions. This design choice was made to
 * provide an intuitive and immersive experience for the user. By clicking and dragging the mouse, players can
 * control the direction and force of the cue strike. The farther the mouse is dragged, the greater the force
 * applied to the cue ball. This method mimics the natural action of using a physical cue stick in real snooker,
 * enhancing the realism and engagement of the game.
 *
 * How the Mouse-Based Cue Function Works:
 * - The player clicks and holds the mouse button to initiate the cue.
 * - As the mouse is dragged, a force line is drawn to indicate the direction and strength of the shot.
 * - Releasing the mouse button applies a force to the cue ball based on the distance dragged.
 * - The force is calculated to ensure it remains within realistic limits, providing a balanced gameplay experience.
 *
 * Unique Extension - Dynamic Weather Effects:
 * One unique extension added to this game is the implementation of dynamic weather effects, which influence
 * the ball movements on the table. This feature adds an additional layer of challenge and strategy to the game.
 * 
 * Weather Conditions:
 * - Clear: Standard conditions with no additional effects.
 * - Wind: A subtle force is applied to all balls, simulating the effect of wind blowing across the table.
 * - Rain: Increased friction on the table surface, making the balls move slower and requiring more precise shots.
 *
 * The weather conditions can be toggled by pressing the 'x' key, cycling between wind and rain. The 'z' key resets
 * the weather to clear. This feature not only makes the game more challenging but also adds variability, ensuring
 * that no two games are the same.
 *
 * Summary:
 * This Snooker game combines realistic physics, intuitive mouse controls, and dynamic weather effects to create
 * a unique and engaging gameplay experience. The design choices aim to enhance user interaction and provide
 * a challenging and enjoyable snooker simulation.
 */

var Engine = Matter.Engine;
var World = Matter.World;
var Bodies = Matter.Bodies;
var Body = Matter.Body;
var Events = Matter.Events;

var engine;
var cueBall;
var walls;
var ballDiameter = 300/36;
var balls;
var myTable; 
var pockets = [];
var mouseConstraint;

var cueStick;
var isDragging = false;
var forceLineLength = 0;

function setup()
{
 createCanvas(1000, 600);
 rectMode(CENTER);

 engine = Engine.create();
 engine.world.gravity.y = 0;

 setupGameElements();
 updateWeather('clear');
}

function setupGameElements()
{
 walls = [];

 myTable = new Table(600, width, height);
    
 generateOuterWalls(width / 2, height / 2);
 generateCueBall(width, height, ballDiameter);
 generateColBalls(width, height, ballDiameter);
 generateRedBalls(width, height, ballDiameter);
 generateCushion();
 generatePockets();
    
 Events.on(engine, 'collisionStart', function(event) 
 {
  var pairs = event.pairs;
  for(var i = 0; i < pairs.length; i++) 
  {
   var pair = pairs[i];

   // Check if the cue ball is involved in the collision
   if(pair.bodyA == cueBall || pair.bodyB == cueBall) 
   {
    var otherBody = (pair.bodyA == cueBall) ? pair.bodyB : pair.bodyA; //if or else condition

    // Check the label of the other body to determine the type of collision
    if(otherBody.label == 'red') 
    {
     console.log('Cue ball collided with a red ball');
     // Handle cue-red collision
    } 
    else if(otherBody.label == 'colored')
    {
     console.log('Cue ball collided with a colored ball');
     // Handle cue-colored ball collision
    } 
    else if(otherBody.label == 'cushion')
    {
     console.log('Cue ball collided with a cushion');
     // Handle cue-cushion collision
    } 
    else if(otherBody.label == 'pocket')
    {
     console.log('Cue ball fell into a pocket');
     // Handle cue-pocket collision
        
     // Move the cue ball off-screen
     Body.setPosition(cueBall, { x: -100, y: -100 });
     Body.setVelocity(cueBall, { x: 0, y: 0 });
    }

   // Check if a colored ball is involved in the collision with pocket
   if (pair.bodyA.label == 'colored' || pair.bodyB.label == 'colored')
   {
    var coloredBall = pair.bodyA.label == 'colored' ? pair.bodyA : pair.bodyB;
    if (pair.bodyA.label == 'pocket' || pair.bodyB.label == 'pocket')
    {
     checkColoredBallsInPocket(coloredBall);
    }
   }
   }
  }
 });
}

function draw()
{
 background(125);
 noStroke();

 Engine.update(engine);
 drawOuterWalls();
 myTable.run();
}

class Table
{
 constructor(length, width, height)
 {
  this.width = width;
  this.height = height;
  this.tableHeight = length / 2;
  this.tableWidth = length;
     
  this.tableLeft = this.width / 2 - this.tableWidth / 2;
  this.tableRight = this.width / 2 + this.tableWidth / 2;
  this.tableTop = this.height / 2 - this.tableHeight / 2;
  this.tableBottom = this.height / 2 + this.tableHeight / 2;
 }

 drawInnerTable()
 {
  push();
  fill(16, 135, 29);
  translate(width / 2, height / 2);
  rect(0, 0, this.tableWidth, this.tableHeight);
  pop();
 }

 drawEdges()
 {
  push();
  translate(width / 2, height / 2);
  fill(228, 205, 91);
  rect(-302, -152, 16, 16, 20, 0, 0, 0);
  rect(302, -152, 16, 16, 0, 20, 0, 0);
  rect(-302, 152, 16, 16, 0, 0, 0, 20);
  rect(302, 152, 16, 16, 0, 0, 20, 0);
  rect(0, -155, 16, 10);
  rect(0, 155, 16, 10);
  pop();
 }

 drawDZone()
 {
  push();
  stroke(255);
  strokeWeight(1);
  noFill();
  line(this.tableHeight + 25, 150, this.tableHeight + 25, 450);
  arc(this.tableWidth / 2 + 25, this.tableWidth / 2, this.tableWidth / 6, this.tableWidth / 6, HALF_PI, -HALF_PI);
  stroke(0);
  textSize(10);
  text('the', this.tableHeight / 2 + 148, this.tableWidth / 2 - 30);
  text('"D"', this.tableHeight / 2 + 128, this.tableWidth / 2);
  text('zone', this.tableHeight / 2 + 148, this.tableWidth / 2 + 30);
  pop();
 }

 drawCueStick()
 {
  if (isDragging)
  {
   // Ensure that the line is drawn only within the table boundaries
   this.constrainedMouseX = constrain(mouseX, this.tableLeft, this.tableRight);  //constrain function ref from p5js
   this.constrainedMouseY = constrain(mouseY, this.tableTop, this.tableBottom);

   this.dx = cueBall.position.x - this.constrainedMouseX;
   this.dy = cueBall.position.y - this.constrainedMouseY;
   this.distance = Math.sqrt(this.dx * this.dx + this.dy * this.dy);

   this.fixedLength = 100; // Fixed length of the cue stick
   this.angle = atan2(this.dy, this.dx);

   this.endX = cueBall.position.x - cos(this.angle) * this.fixedLength;
   this.endY = cueBall.position.y - sin(this.angle) * this.fixedLength;

   stroke(255);
   strokeWeight(4);
   line(cueBall.position.x, cueBall.position.y, this.endX, this.endY);

   // Draw direction indicator
   strokeWeight(2);
   this.indicatorLength = 100; // Length of the direction indicator
   this.indicatorEndX = cueBall.position.x + cos(this.angle) * this.indicatorLength;
   this.indicatorEndY = cueBall.position.y + sin(this.angle) * this.indicatorLength;
   line(cueBall.position.x, cueBall.position.y, this.indicatorEndX, this.indicatorEndY);
   noStroke();
  }
 }
    
 drawPockets()
 {
  drawPockets();
 }
    
 drawCueBall()
 {
  drawCueBall();
 }
    
 drawColBalls()
 {
  drawColBalls();
 }
    
 drawRedBalls()
 {
  drawRedBalls();
 }
    
 drawCushion()
 {
  drawCushion();
 }
    
 checkCollisionCB()
 {
  checkCollisionCB();  
 }

 checkCollisionRB()
 {
  checkCollisionRB();
 }
    
 applyWeatherEffects()
 {
  applyWeatherEffects();
 }

 run()
 {
  this.drawInnerTable();
  this.drawEdges();
  this.drawDZone();
  this.drawCueStick();
  this.drawPockets();
  this.drawCueBall();
  this.drawColBalls();
  this.drawRedBalls();
  this.drawCushion();
  this.checkCollisionCB();
  this.checkCollisionRB();
  this.applyWeatherEffects();
 }
}

function mousePressed() {
 if(mouseX > myTable.tableLeft && mouseX < myTable.tableRight && mouseY > myTable.tableTop && mouseY < myTable.tableBottom)
 {
  isDragging = true;
 }
}

function mouseReleased()
{
 if(isDragging) 
 {
  if(mouseX > myTable.tableLeft && mouseX < myTable.tableRight && mouseY > myTable.tableTop && mouseY < myTable.tableBottom) 
  {
   var maxForceMagnitude = 0.001;
   var minForceMagnitude = 0.0001;

   var dx = (cueBall.position.x - mouseX);
   var dy = (cueBall.position.y - mouseY);
   var distance = Math.sqrt(dx * dx + dy * dy);

   // Scale force with distance, within defined max and min magnitude
   var scaledForceMagnitude = Math.min(maxForceMagnitude, Math.max(minForceMagnitude, distance / 1000));

   var forceX = (dx / distance) * scaledForceMagnitude;
   var forceY = (dy / distance) * scaledForceMagnitude;

   var appliedForce = { x: forceX, y: forceY };
   Body.applyForce(cueBall, { x: cueBall.position.x, y: cueBall.position.y }, appliedForce);
  }
 isDragging = false;
 forceLineLength = 0;
 }
}

function keyPressed()
{
 if(key == '1') 
 { 
  resetToStartingPositions();
 } 
 else if(key == '2') 
 {
  randomizePositions(true); // Randomize red balls only
 } 
 else if(key == '3')
 { 
  randomizePositions(false); // Randomize all balls
 }
 else if(key == "c" || key == "C") 
 {
  insertCueBall();
 }
 else if (key == 'z' || key == 'Z')
 {
  updateWeather('clear');
 } 
 else if (key == 'x' || key == 'X')
 { 
  toggleWeather();
 }
}

function drawVertices(vertices)
{
 beginShape();
 for(var i = 0; i < vertices.length; i++)
 {
  vertex(vertices[i].x, vertices[i].y);
 }
 endShape(CLOSE);
}