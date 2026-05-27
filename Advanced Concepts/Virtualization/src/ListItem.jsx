import React from 'react'

const ListItem = ({number}) => {
  return (
    <div className='list-item'>
        {number}. Item-{number}
    </div>
  )
}

export default ListItem