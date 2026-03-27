var colBal1, colBal2, colBal3, colBal4, colBal5, colBal6;

var redBalls = [];
var initialRedPos = [];

var colBalls = [];
var initialPos = [];

var cush1, cush2, cush3, cush4, cush5, cush6;

var coloredBallsInPocket = 0;

var currentWeather = { condition: 'clear' };
var windForce = { x: 0, y: 0 };

function generateOuterWalls(centerX, centerY)
{
 noStroke();
 var wall1 = Bodies.rectangle(centerX,centerY-155,605,10,{isStatic: true}); 
 var wall2 = Bodies.rectangle(centerX,centerY+155,605,10,{isStatic: true}); 
 var wall3 = Bodies.rectangle(centerX-305,centerY,10,305,{isStatic: true}); 
 var wall4 = Bodies.rectangle(centerX+305,centerY,10,305,{isStatic: true}); 
    
 walls.push(wall1);
 walls.push(wall2);
 walls.push(wall3);
 walls.push(wall4);
 World.add(engine.world, [wall1,wall2,wall3,wall4]);
}

function drawOuterWalls()
{
 fill(76, 42, 3);
 for(var i=0; i<walls.length; i++)
 {
  drawVertices(walls[i].vertices);
 } 
}

function generateCueBall(width, height, ballDiameter)
{
 cueBall = Bodies.circle(-100, -100, ballDiameter/2, {restitution: 0.9, friction: 0.02, label: 'cueBall'});
 World.add(engine.world, [cueBall]);
}

function drawCueBall()
{
 fill(255);
 ellipse(cueBall.position.x, cueBall.position.y, ballDiameter);
}

function insertCueBall()
{
 var dZoneCenterX = width / 2 - myTable.tableWidth / 2 + myTable.tableWidth / 6;
 var dZoneCenterY = height / 2;

 Body.setPosition(cueBall, { x: dZoneCenterX, y: dZoneCenterY });
 Body.setVelocity(cueBall, { x: 0, y: 0 });
}

function generateColBalls(width, height, ballDiameter)
{
 colBalls = [];
 initialPos = [];
 var positions = [
     { x: width / 3.08, y: height / 2.4 },
     { x: width / 3.08, y: height / 2 },
     { x: width / 3.08, y: height / 1.71 },
     { x: width / 2, y: height / 2 },
     { x: width / 1.5 - ballDiameter, y: height / 2 },
     { x: width / 1.34, y: height / 2 }
 ];

 var colors = [
     "rgb(46, 90, 36)",  
     "rgb(184, 124, 78)", 
     "rgb(219, 250, 78)", 
     "rgb(0, 0, 255)",    
     "rgb(216, 181, 184)",
     "rgb(0, 0, 0)"       
 ];

 for (var i = 0; i < positions.length; i++) {
  var ball = Bodies.circle(positions[i].x, positions[i].y, ballDiameter / 2, {
  restitution: 0.9,
  friction: 0.02,
  label: 'colored',
  render: { fillStyle: colors[i] }
  });
     
  World.add(engine.world, ball);
  colBalls.push(ball);
  initialPos.push({x: positions[i].x, y: positions[i].y});
 }
}

function drawColBalls()
{
 noStroke();
 for (var i = 0; i < colBalls.length; i++)
 {
  var ball = colBalls[i];
  fill(ball.render.fillStyle); 
  ellipse(ball.position.x, ball.position.y, ball.circleRadius * 2, ball.circleRadius * 2);
 }
}


function generateRedBalls(width, height, ballDiameter)
{
 var startX = width / 1.5; // Center x-axis starting point
 var startY = height / 2;  // Center y-axis starting point
 var spacing = ballDiameter;  // Spacing between balls
 var rows = 5;  // Number of rows in triangle

 for (var i = 0; i < rows; i++) {
  for (var j = 0; j <= i; j++) {
   var x = startX + i * ballDiameter * Math.sqrt(3)/2 ;
   var y = startY - i * ballDiameter / 2 + j * spacing;
   var ball = Bodies.circle(x, y, ballDiameter / 2, {restitution: 1, friction: 0.2, label: 'red'});
   redBalls.push(ball);
   initialRedPos.push({x: x, y: y});
  }
 }
 World.add(engine.world, redBalls);  // Add all red balls to the physics world
}

function drawRedBalls()
{
 fill(255, 0, 0); 
 noStroke(); 
 for (var i = 0; i < redBalls.length; i++)
 {
  var ball = redBalls[i];
  ellipse(ball.position.x, ball.position.y, ball.circleRadius * 2, ball.circleRadius * 2);
 }
}

function generateCushion()
{
 var options = {
  isStatic: false,  // Dynamic but nearly immovable due to high density
  restitution: 0.8, // High restitution for more bounce
  friction: 0.3,    // Moderate friction
  density: 1000,    // Very high density to make them nearly immovable
  label: 'cushion',
  inertia: Infinity // Prevent rotation
 };
 // Define cushions with specific restitution and friction values
 cush1 = Bodies.rectangle(width/2 - 148, height/2 - 147.5, 276, 5, options);
 cush2 = Bodies.rectangle(width/2 + 148, height/2 - 147.5, 276, 5, options);
 cush3 = Bodies.rectangle(width/2 - 148, height/2 + 147.5, 276, 5, options);
 cush4 = Bodies.rectangle(width/2 + 148, height/2 + 147.5, 276, 5, options);
 cush5 = Bodies.rectangle(width/2 - 298, height/2, 5, 277, options);
 cush6 = Bodies.rectangle(width/2 + 298, height/2, 5, 277, options);
    
 // Add cushions to the world
 World.add(engine.world, [cush1, cush2, cush3, cush4, cush5, cush6]);
}


function drawCushion()
{
 noStroke();
 fill(0, 0, 0, 90);
 rect(cush1.position.x, cush1.position.y, 276, 5);
 rect(cush2.position.x, cush2.position.y, 276, 5);
 rect(cush3.position.x, cush3.position.y, 276, 5);
 rect(cush4.position.x, cush4.position.y, 276, 5);
 rect(cush5.position.x, cush5.position.y, 5, 277);
 rect(cush6.position.x, cush6.position.y, 5, 277);
}

function generatePockets()
{
 var tableLeft = width / 2 - myTable.tableWidth / 2;
 var tableTop = height / 2 - myTable.tableHeight / 2;
 var pocketRadius = ballDiameter * 1.5 / 2;

 // Positions for the pockets
 var positions = [
  { x: tableLeft + 4, y: tableTop + 3 },
  { x: tableLeft + 4, y: tableTop + myTable.tableHeight - 3 },
  { x: width / 2, y: tableTop},
  { x: width / 2, y: tableTop + myTable.tableHeight},
  { x: width - tableLeft - 4, y: tableTop + 3 },
  { x: width - tableLeft - 4, y: tableTop + myTable.tableHeight - 3 }
 ];

 for (var i = 0; i < positions.length; i++) {
  var pos = positions[i];
  var pocket = Matter.Bodies.circle(pos.x, pos.y, pocketRadius, {
    isSensor: true,
    label: 'pocket',
    render: { fillStyle: 'black' }
    });
  Matter.World.add(engine.world, pocket);
  pockets.push(pocket);
 }
}

function drawPockets()
{
 fill(0);
 for (var i = 0; i < pockets.length; i++)
 {
  var pocket = pockets[i];
  ellipse(pocket.position.x, pocket.position.y, pocket.circleRadius * 2, pocket.circleRadius * 2);
 }
}

function checkCollisionRB()
{
 for (var i = 0; i < redBalls.length; i++)
 {
  for (var j = 0; j < pockets.length; j++)
  {
   var redBallLocX = redBalls[i].position.x;
   var redBallLocY = redBalls[i].position.y;
   var pocketLocX = pockets[j].position.x;
   var pocketLocY = pockets[j].position.y;

   var d = dist(redBallLocX, redBallLocY, pocketLocX, pocketLocY);
         
   var pocketRadius = pockets[j].circleRadius; 
   var ballRadius = redBalls[i].circleRadius; 

   if (d < pocketRadius + ballRadius)
   {
    Matter.World.remove(engine.world, redBalls[i]);
    redBalls.splice(i, 1);
    // Since the ball is removed, decrease i to prevent skipping the next ball
    i--;
    break; // Exit the inner loop if the ball is removed
   }
  }
 }
}

function checkCollisionCB()
{
 for(var i=0; i < colBalls.length; i++)
 {
  for(var j=0; j < pockets.length; j++)
  {
   var colBallLocX = colBalls[i].position.x;
   var colBallLocY = colBalls[i].position.y;
   var pocketLocX = pockets[j].position.x;
   var pocketLocY = pockets[j].position.y;  
      
   var d = dist(colBallLocX, colBallLocY, pocketLocX, pocketLocY);
      
   var pocketRadius = pockets[j].circleRadius;
   var ballRadius = colBalls[i].circleRadius;
      
   if(d < pocketRadius + ballRadius)
   {
    coloredBallsInPocket++;
     if (coloredBallsInPocket > 1)
     {
      alert('Error: More than one colored ball pocketed!');
      Matter.Body.setPosition(colBalls[i], {x: initialPos[i].x, y: initialPos[i].y});
      Matter.Body.setVelocity(colBalls[i], {x: 0, y:0});
      coloredBallsInPocket = 0; // Reset the counter
     }
    Matter.Body.setPosition(colBalls[i], {x: initialPos[i].x, y: initialPos[i].y});
    Matter.Body.setVelocity(colBalls[i], {x: 0, y:0});
   }
  }
 }
}

function resetToStartingPositions() 
{
 for (let i = 0; i < colBalls.length; i++)
 {
  Matter.Body.setPosition(colBalls[i], initialPos[i]);
  Matter.Body.setVelocity(colBalls[i], { x: 0, y: 0 });
 }
 for (let i = 0; i < redBalls.length; i++) 
 {
  Matter.Body.setPosition(redBalls[i], initialRedPos[i]);
  Matter.Body.setVelocity(redBalls[i], { x: 0, y: 0 });
 }
}

function randomizePositions(redsOnly)
{
 //inner table bounds accounting for ball radius to prevent overlap with walls
 var cushionOffset = 10; 
 var tableLeft = width / 2 - myTable.tableWidth / 2 + cushionOffset + ballDiameter / 2;
 var tableRight = width / 2 + myTable.tableWidth / 2 - cushionOffset - ballDiameter / 2;
 var tableTop = height / 2 - myTable.tableHeight / 2 + cushionOffset + ballDiameter / 2;
 var tableBottom = height / 2 + myTable.tableHeight / 2 - cushionOffset - ballDiameter / 2;

 if(!redsOnly)
 {
  // Randomize colored balls within table bounds below the cushions
  for(let i = 0; i < colBalls.length; i++)
  {
   const newPos = {
    x: random(tableLeft, tableRight),
    y: random((tableTop + tableBottom) / 2, tableBottom)
   };
   Matter.Body.setPosition(colBalls[i], newPos);
  }
 }

  // Randomize red balls within table bounds below the cushions
  for(let i = 0; i < redBalls.length; i++)
  {
   const newPos = {
    x: random(tableLeft, tableRight),
    y: random((tableTop + tableBottom) / 2, tableBottom)
   };
   Matter.Body.setPosition(redBalls[i], newPos);
  }
}

var coloredBallsInPocket = 0;

function checkColoredBallsInPocket(ball)
{
 if(ball.label == 'colored')
 {
  coloredBallsInPocket++;
  if(coloredBallsInPocket > 1) 
  {
   alert('Error: More than one colored ball pocketed!');
   coloredBallsInPocket = 0; // Reset the counter
  }
 }
}

//Extension

function updateWeather(condition) 
{
 if(condition)
 {
  currentWeather.condition = condition;
 } 
 else 
 {
  currentWeather.condition = 'clear';
 }
 
 if(currentWeather.condition == 'wind')
 {
  windForce.x = random(-0.000001, 0.000001);
 } 
 else
 {
  windForce.x = 0;
  windForce.y = 0;
 }

 console.log('Weather updated to:', currentWeather.condition);
}

function toggleWeather()
{
 currentWeather.condition = currentWeather.condition == 'wind' ? 'rain' : 'wind'; //Another way of implementing if else
 updateWeather(currentWeather.condition);
}

function applyWeatherEffects()
{
 if(currentWeather.condition == 'wind')
 {
  applyWindEffect();
 } 
 else if(currentWeather.condition == 'rain') 
 {
  applyRainEffect();
 } 
 else 
 {
  clearWeatherEffect();
 }
}

function applyWindEffect()
{
 for(var i = 0; i < colBalls.length; i++)
 {
  Body.applyForce(colBalls[i], colBalls[i].position, windForce);
 }
 for(var i = 0; i < redBalls.length; i++)
 {
  Body.applyForce(redBalls[i], redBalls[i].position, windForce);
 }
 Body.applyForce(cueBall, cueBall.position, windForce);
}

function applyRainEffect()
{
 for(var i = 0; i < colBalls.length; i++)
 {
  colBalls[i].friction = 0.1; // Decrease friction for rain effect
 }
 for(var i = 0; i < redBalls.length; i++)
 {
  redBalls[i].friction = 0.1; // Decrease friction for rain effect
 }
 cueBall.friction = 0.1; // Decrease friction for rain effect
}

function clearWeatherEffect() 
{
 for(var i = 0; i < colBalls.length; i++) 
 {
  colBalls[i].friction = 0.2; // Reset friction
 }
 for(var i = 0; i < redBalls.length; i++) 
 {
  redBalls[i].friction = 0.2; // Reset friction
 }
 cueBall.friction = 0.2; // Reset friction
}








