const test=require("node:test"),assert=require("node:assert/strict");
function segment(c){return c.orders_count>1?"repeat":c.total_spent>=500?"high-spend":c.orders_count===0?"inactive":"regular";}
test("classifies repeat customers",()=>assert.equal(segment({orders_count:3,total_spent:100}),"repeat"));
test("classifies high spenders",()=>assert.equal(segment({orders_count:1,total_spent:800}),"high-spend"));
test("classifies customers without orders",()=>assert.equal(segment({orders_count:0,total_spent:0}),"inactive"));