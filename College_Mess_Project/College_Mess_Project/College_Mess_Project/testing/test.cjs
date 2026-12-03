const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const calculate = require("../demo/calculator.js");
function check(name, callback) { callback(); console.log("PASS  " + name); }
check("Monday sample: +5 meals, 40 g and 20 g per meal", () =>
  assert.deepEqual(calculate(95,100,4,2),{gap:5,unserved:40,plate:20}));
check("Fewer diners than confirmed, zero waste", () =>
  assert.deepEqual(calculate(100,90,0,0),{gap:-10,unserved:0,plate:0}));
for(const [label, fields] of [
  ["zero meals",[1,0,0,0]],["negative waste",[1,1,-1,0]],
  ["fractional attendance",[1.5,1,0,0]],["missing weight",[0,1,NaN,0]]
]) check("Reject " + label, () => assert.throws(() => calculate(...fields)));
check("Five sample lunches: 500 meals, 30 g unserved and 20 g plate waste per meal", () => {
  const rows=fs.readFileSync(path.join(__dirname,"../data/Sample_Lunches.csv"),"utf8").trim().split(/\r?\n/).slice(1);
  const totals=[0,0,0,0];
  for(const row of rows) row.split(",").slice(2).forEach((v,i)=>totals[i]+=Number(v));
  assert.deepEqual(totals,[480,500,15,10]);
  assert.deepEqual(calculate(...totals),{gap:20,unserved:30,plate:20});
});
