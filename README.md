# Interactive Bézier Curve with Physics-Based Control

## Overview
This project implements an interactive quadratic Bézier curve using HTML Canvas and JavaScript.
The curve responds smoothly to mouse movement using basic physics principles such as velocity,
acceleration, and damping.

## Bézier Curve
A quadratic Bézier curve is defined using:
- A start point
- A control point
- An end point

The curve is drawn using the HTML Canvas API method `quadraticCurveTo()`.

## Interaction
Mouse movement is used as a sensor input. The mouse position acts as a target position
for the control point of the Bézier curve.

## Physics-Based Motion
Instead of moving instantly, the control point follows the mouse smoothly using:
- Velocity
- Acceleration
- Friction (damping)

This creates a natural and smooth animation effect.

## Technologies Used
- HTML5 Canvas
- JavaScript
- requestAnimationFrame for animation

## References
- MDN Web Docs – Canvas API and Bézier Curves
- Basic kinematics concepts (velocity and acceleration)

## Author
This project was implemented individually as part of the FLAM assignment.
