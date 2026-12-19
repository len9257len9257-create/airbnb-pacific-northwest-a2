import React from 'react'
import { Example } from '../storyExamples'
import { EmptyState } from '../components'

export default { title:'Browse/EmptyState', component:EmptyState,
  render: args => <Example key={JSON.stringify(args)} part="EmptyState" initial={args}/> }
export const NoMatches = { args: {} }
export const EmptyWishlist = { args: {"filters":{"savedOnly":true}} }

