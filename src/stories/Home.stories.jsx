import React from 'react'
import { Example } from '../storyExamples'
import { Home } from '../App'

export default { title:'Pages/Home', component:Home,
  render: args => <Example key={JSON.stringify(args)} part="Home" initial={args}/> }
export const Desktop = { args: {} }
export const Filtered = { args: {"filters":{"category":"Cabins"}} }

