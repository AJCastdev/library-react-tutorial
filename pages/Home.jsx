import React from 'react'
import Landing from '../components/Landing'
import Highlights from '../components/Highlights'
import Featured from '../components/Featured'
import Discounted from '../components/Discounted'
import Explorer from '../components/Explorer'

const Home = () => {
  return (
    <>
    <Landing />
      <Highlights />
      <Featured />
      <Discounted />
      <Explorer />
      </>
  )
}

export default Home