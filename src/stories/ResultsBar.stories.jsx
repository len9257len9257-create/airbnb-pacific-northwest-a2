import React from 'react'
import { Example } from '../storyExamples'
import { ResultsBar } from '../components'

export default { title:'Browse/ResultsBar', component:ResultsBar,
  render: args => <Example key={JSON.stringify(args)} part="ResultsBar" initial={args}/> }
export const Recommended = { args: {} }
export const TopRated = { args: {"filters":{"sort":"Top rated"}} }
export const NoResults = { args: {"title":"Stays matching “Tokyo”","total":0} }

