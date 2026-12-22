https://evastrings.github.io/color-mixer/

color-mixer is a fun project that lets you observe light addition of two colors. Example: green + blue = cyan

It adds each color channel together and caps it at 255:
model:
```
min(255, c1 + c2)
```
```
(0, 255, 0) + (0, 0, 255) = (0, 255, 255)
```

To clone the repo, paste this in your bash terminal:

```
git clone https://github.com/Evastrings/color-mixer/
```

then enter the directory:
```
cd color-mixer
```

you can run the index.html file directly from your code editor, but a better way would be clicking on the index.html file from your file explorer

Demo:
Open style.css, go to .color-a or .color-b and change the background-color, save it [ctrl + s] and reload the index.html in your browser to see the computed result
![demo](demo.gif)


FAILURE LOGS:
Wrong prediction: I predicted red at 100% confidence and the correct answer was green (0,255,0) when testing a model for pigment mixing (cyan and yellow). It was wrong because the model is:
```
(c1 * c2) / 255
```
cyan(0, 255, 255) and yellow(255, 255, 0) in this model would be:
```
((0 * 255) / 255, (255 * 255) / 255, (255 * 0) / 255)
```
which would result in:
```
(0, 255, 0)
```


CUT DOWN FEATURES:
Pigment mixing model: It needed nodes I haven't mastered yet and ship date mattered more
Controls to select colors directly in the browser and watch it compute the new colors in realtime: Also needed nodes I haven't mastered yet
