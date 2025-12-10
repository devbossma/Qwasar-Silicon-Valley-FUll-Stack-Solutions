# Welcome to My Moving Box Realtime
***

## Task
Create a smooth diagonal animation that moves a red box from its starting position (right: 70, bottom: 70) to the bottom-right corner (0, 0) over exactly 35 seconds,
 updating the position gradually using JavaScript only.

## Description
I solved this by calculating incremental steps for both horizontal and vertical movement, 
then using setInterval to update the box's position every 500ms.
The solution divides the total distance by the number of steps needed (70 steps over 35 seconds) 
and smoothly decreases both the right and bottom CSS properties until the box reaches its destination.

## Installation
This is a standalone HTML file with embedded JavaScript.
Simply open index.html in any web browser - no installation or dependencies required.

```bash
    git clone https://git.us.qwasar.io/my_moving_box_realtime_189084_qunchg/my_moving_box_realtime.git
```

## Usage
```JavaScript<!-- Simply open the HTML file in a browser -->
open index.html
```

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
