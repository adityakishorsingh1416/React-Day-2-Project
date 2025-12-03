import React from 'react'
import Navbar from './Navbar'
import Page1 from '../Section1/page1'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full'>
    <Navbar />
    <Page1 users={props.users}/>
    </div>
  )
}

export default Section1
