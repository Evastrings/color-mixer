https://evastrings.github.io/color-mixer/

color-mixer is a fun project that lets you observe light addition of two colors. Example: green + blue = cyan

It adds each color channel together and caps it at 255:
model:
python prototype, not in this repo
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


## FAILURE LOGS:
**What happened:** I predicted red at 100% confidence for cyan + yellow under the pigment model. My reasoning was that only the shared color would survive and everything else would go to 0. That idea was right, but I picked the wrong shared color: cyan is (0, 255, 255) and yellow is (255, 255, 0), so what they share is green, giving (0, 255, 0). I was lazy to think and answered from a feeling instead of the numbers.

**What I do now:** Before predicting, I write both colors as RGB triples and compute the model channel by channel. I run the code to check, and I don't go above 90% confidence on a prediction unless I've named a check that isn't just my own reasoning.

model:
python prototype, not in this repo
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



## CUT DOWN FEATURES:
Pigment mixing model: It needed nodes I haven't mastered yet and ship date mattered more
Controls to select colors directly in the browser and watch it compute the new colors in realtime: Also needed nodes I haven't mastered yet
