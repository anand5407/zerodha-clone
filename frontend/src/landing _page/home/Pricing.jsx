import React from 'react'

export default function Pricing() {
  return (
    <div className='container mt-5 mb-5'>
      <div className='row'>
        <div className='col-4'>
          <h1>Unbeatable Pricing</h1>
          <p>We provide the concept of descount brocking and prise
            transparency in india. Flat free and no hidden charges
          </p>
          <a href="/">see pricing </a>
        </div>
        <div className='col-2'></div>
        <div className='col-6'>
          <div className='container'>
            <div className='row text-center'>
              <div className='col-6 border p-2' style={{height:'150px'}}>
                <h1 className='mb-3'>Rs 0</h1>
                <p>free equality deivery</p>
              </div>
              <div className='col-6 border p-2 w-10' style={{height:'150px'}}>
                 <h1 className='mb-3'>Rs 20</h1>
                <p>Intraday and F&O</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
