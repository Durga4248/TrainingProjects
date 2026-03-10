//var {add} =require('../math');
var expect=require('chai').expect ;


describe('addition' ,()=>{
    it('returns addition of 1 and 5',()=>{
        expect(1+5).to.eq(6);
    })
})

describe('subtraction',()=>{
    it('returns subtraction of 1 and 5',()=>{
        expect(1-5).to.eq(-4);
    })
})