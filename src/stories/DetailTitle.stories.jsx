import React from 'react'
import { Example } from '../storyExamples'
import { DetailTitle } from '../components'

export default { title:'Listing/DetailTitle', component:DetailTitle,
  render: args => <Example key={JSON.stringify(args)} part="DetailTitle" initial={args}/> }
export const Default = { args: {} }
export const Saved = { args: {"saved":true} }

