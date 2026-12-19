import React from 'react'
import { Example } from '../storyExamples'
import { StayInfo } from '../components'

export default { title:'Listing/StayInfo', component:StayInfo,
  render: args => <Example key={JSON.stringify(args)} part="StayInfo" initial={args}/> }
export const Cabin = { args: {} }
export const Treehouse = { args: {"index":3} }

