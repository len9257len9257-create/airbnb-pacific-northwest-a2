import React from 'react'
import { Example } from '../storyExamples'
import { SaveButton } from '../components'

export default { title:'Shared/SaveButton', component:SaveButton,
  render: args => <Example key={JSON.stringify(args)} part="SaveButton" initial={args}/> }
export const Default = { args: {} }
export const Selected = { args: {"saved":true} }
export const OverPhoto = { args: {"overPhoto":true} }
export const Disabled = { args: {"disabled":true} }
export const Wide = { args: {"wide":true} }

export const DisabledOverPhoto = { args: {overPhoto:true,disabled:true} }
export const DisabledWide = { args: {wide:true,disabled:true} }
