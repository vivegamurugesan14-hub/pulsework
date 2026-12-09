import React from 'react'

const StudentDetail = ({name, email,age,course}) => {

  return (
          <div>
            <h3>{name}</h3>
            <p>{email}</p>
            <p>{age}</p>
            <p>{course}</p>
          
          </div>
  )
}

export default StudentDetail