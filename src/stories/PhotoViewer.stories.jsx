import React from 'react'
import { Example } from '../storyExamples'
import { PhotoViewer } from '../components'

export default { title:'Listing/PhotoViewer', component:PhotoViewer,
  render: args => <Example key={JSON.stringify(args)} part="PhotoViewer" initial={args}/> }
export const Open = { args: {} }

