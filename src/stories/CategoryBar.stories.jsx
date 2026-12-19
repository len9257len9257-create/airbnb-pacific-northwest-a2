import React from 'react'
import { Example } from '../storyExamples'
import { CategoryBar } from '../components'

export default { title:'Browse/CategoryBar', component:CategoryBar,
  render: args => <Example key={JSON.stringify(args)} part="CategoryBar" initial={args}/> }
export const All = { args: {} }
export const Cabins = { args: {"filters":{"category":"Cabins"}} }

