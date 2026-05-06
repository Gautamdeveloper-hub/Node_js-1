// globalThis.console.log("hey guys")
const marvelHero = require("./app");

// // globalThis.console.log(module);

// // console.log(globalThis.process)
// console.log(process);

console.log(marvelHero);
marvelHero.push("Captain");
console.log(marvelHero);
marvelHero.pop();
console.log(marvelHero);

marvelHero.unshift("Superman");
console.log(marvelHero);
marvelHero.shift();
console.log(marvelHero);
const dcHero = [" Roman ", "spiderman"];

//  const allHeors = [...marvelHero, ...dcHero ]
const allHeors = marvelHero.concat(dcHero);
console.log(allHeors);




module.exports = allHeors;