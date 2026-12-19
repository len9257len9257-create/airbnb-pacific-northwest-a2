import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import {stays,results,sorts,categories} from '../src/stays.js'

test('twelve stable listing IDs, five local photos each',()=>{
  assert.equal(new Set(stays.map(s=>s.id)).size,12)
  for(const s of stays){
    assert.equal(new Set(s.photos).size,5)
    for(const id of s.photos)assert.ok(existsSync(new URL('../public/stays/'+id+'.jpg',import.meta.url)))
    assert.ok(s.price>0 && s.rating>0 && s.rating<=5 && s.intro && s.more)
  }
})
test('search covers full places, stay names and no results',()=>{
  assert.equal(results({query:'  PACKWOOD, wash  '})[0].id,'packwood')
  assert.equal(results({query:'hammock'})[0].city,'Packwood')
  assert.equal(results({query:'Tokyo'}).length,0)
  assert.equal(results({query:'  '}).length,12)
})
test('category and wishlist filters intersect',()=>{
  assert.equal(results({savedOnly:true}).length,0)
  assert.deepEqual(results({savedOnly:true,category:'Cabins',saved:['packwood','bend']}).map(s=>s.id),['packwood'])
  assert.equal(categories.slice(1).reduce((n,category)=>n+results({category}).length,0),12)
})
test('sort order leaves recommendation order intact',()=>{
  assert.equal(results({sort:sorts[1]})[0].price,121)
  assert.equal(results({sort:sorts[2]})[0].rating,'4.99')
  assert.equal(results({})[0].id,'packwood')
})

