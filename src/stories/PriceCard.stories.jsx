import React from 'react'
import { Example } from '../storyExamples'
import { PriceCard } from '../components'

export default { title:'Listing/PriceCard', component:PriceCard,
  render: args => <Example key={JSON.stringify(args)} part="PriceCard" initial={args}/> }
export const Default = { args: {} }
export const Saved = { args: {"saved":true} }

