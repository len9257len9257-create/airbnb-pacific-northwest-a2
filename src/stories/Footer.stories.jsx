import React from 'react'
import { Example } from '../storyExamples'
import { Footer } from '../components'

export default { title:'Shared/Footer', component:Footer,
  render: args => <Example key={JSON.stringify(args)} part="Footer" initial={args}/> }
export const Default = { args: {} }

