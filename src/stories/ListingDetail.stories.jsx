import React from 'react'
import { Example } from '../storyExamples'
import { ListingDetail } from '../App'

export default { title:'Pages/ListingDetail', component:ListingDetail,
  render: args => <Example key={JSON.stringify(args)} part="ListingDetail" initial={args}/> }
export const Desktop = { args: {} }
export const Saved = { args: {"saved":true} }

