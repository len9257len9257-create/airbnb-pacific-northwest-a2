import React from 'react'
import { Example } from '../storyExamples'
import { StayCard } from '../components'

export default { title:'Browse/StayCard', component:StayCard,
  render: args => <Example key={JSON.stringify(args)} part="StayCard" initial={args}/> }
export const GuestFavorite = { args: {} }
export const Standard = { args: {"index":1} }
export const Saved = { args: {"saved":true} }

