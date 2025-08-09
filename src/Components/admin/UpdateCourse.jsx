import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

const UpdateCourse = () => {

    let [course,setCourse]=useState({
        name:'',
        duration:'',
        cost:''
    })

    const navigate=useNavigate()

    useEffect(()=>{
        let fetchCourse=async ()=>{
            // let response=await axios.
        }
    },[])
  return <>
  
    <h1>update course</h1>

  </>
}

export default UpdateCourse