import React from 'react'
import { Example } from '../storyExamples'
import { Header } from '../components'

export default { title:'Shared/Header', component:Header,
  render: args => <Example key={JSON.stringify(args)} part="Header" initial={args}/> }
export const Home = { args: {} }
export const Detail = { args: {"detail":true} }
export const Wishlist = { args: {"saved":true,"filters":{"savedOnly":true}} }

