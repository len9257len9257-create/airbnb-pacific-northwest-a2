import React from 'react'
import { Example } from '../storyExamples'
import { PhotoGallery } from '../components'

export default { title:'Listing/PhotoGallery', component:PhotoGallery,
  render: args => <Example key={JSON.stringify(args)} part="PhotoGallery" initial={args}/> }
export const Cabin = { args: {} }
export const Lakefront = { args: {"index":1} }

