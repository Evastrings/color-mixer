console.log("JavaScript is running!");

const swatches = document.querySelectorAll('.swatches')
const third_swatch = document.querySelectorAll('.swatches')[2]
const color_a = document.querySelectorAll('.color-a')[0]
const color_b = document.querySelectorAll('.color-b')[0]
const disp = document.querySelector('#disp')


const color_aStyles = window.getComputedStyle(color_a).backgroundColor
const color_bStyles = window.getComputedStyle(color_b).backgroundColor


function parseRgb(dom_color) {
    return dom_color.slice(4, -1).split(',').map(Number)
}

function mixAdd(c1, c2) {
    const added_color = c1.map((channel, index) => Math.min(255, channel + c2[index]));

    return added_color
}

console.log(parseRgb("rgb(12, 34, 56)"));



console.log(mixAdd(parseRgb(color_aStyles), parseRgb(color_bStyles)))

console.log(mixAdd([0, 255, 255], [255,255, 0]))

console.log(mixAdd([200, 100, 0], [100, 100, 0]))





let passed = 0;
let failed = 0;

function testAssert(condition, message) {
  console.assert(condition, message);
  if (condition) {
    passed++;
  } else {
    failed++;
  }
}


testAssert(
    parseRgb("rgb(0, 255, 255)").every((v, i) => v === [0, 255, 255][i]),
    "Channels do not match: test0"
);

testAssert(
  mixAdd([255, 0, 0], [0, 0, 255]).every((v, i) => v === [255, 0, 255][i]),
  "Channels do not match: test1"
);

testAssert(
  mixAdd([0, 255, 255], [255, 255, 0]).every((v, i) => v === [255, 255, 255][i]),
  "Channels do not match: test2"
);

testAssert(
  mixAdd([200, 100, 0], [100, 100, 0]).every((v, i) => v === [255, 200, 0][i]),
  "Channels do not match: test3"
);

testAssert(
  mixAdd([0, 0, 0], [0, 255, 255]).every((v, i) => v === [0, 255, 255][i]),
  "Channels do not match: test4"
);

testAssert(
  mixAdd([120, 200, 50], [90, 40, 230]).every((v, i) => v === [210, 240, 255][i]),
  "Channels do not match: test5"
);

console.log(`Tests passed: ${passed}`);
console.log(`Tests failed: ${failed}`);



const swatch_col = mixAdd(parseRgb(color_aStyles), parseRgb(color_bStyles));
disp.textContent = `rgb(${swatch_col.join(',')})`;

third_swatch.style.backgroundColor = `rgb(${swatch_col.join(',')})`



// (255,0,0) + (0,0,255) = (255,0,255)
// (0,255,255) + (255,255,0) = (255,255,255)
// (200,100,0) + (100,100,0) = (255,200,0)
// any color + (0,0,0) is unchanged


// console.log(color_aStyles)
// console.log(color_bStyles)

// const c = color_aStyles
// const cslice = c.slice(4, -1)
// const csplit = cslice.split(',')
// const cnum = csplit.map(Number)

// d = c.slice(4, -1).split(',').map(Number)

// console.log(d)
// console.log('above is d')
// console.log(c)
// console.log(cslice)
// console.log(csplit)
// console.log(cnum)


// console.assert(
//     mixAdd([255, 0, 0], [0, 0, 255]).every((v, i) => v === [255, 0, 255][i]),
//     "Channels do not match: test1"
// );

// console.assert(
//     mixAdd([0, 255, 255], [255, 255, 0]).every((v, i) => v === [255, 255, 255][i]),
//     "Channels do not match: test2"
// );

// console.assert(
//     mixAdd([200, 100, 0], [100, 100, 0]).every((v, i) => v === [255, 200, 0][i]),
//     "Channels do not match: test3"
// );

// console.assert(
//     mixAdd([0, 0, 0], [0, 255, 255]).every((v, i) => v === [0, 255, 255][i]),
//     "Channels do not match: test4"
// );

// console.assert(
//     parseRgb("rgb(0, 255, 255)").every((v, i) => v === [0, 255, 255][i]),
//     "Channels do not match: test0"
// );