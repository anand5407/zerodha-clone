
import React from 'react'

export default function Education() {
  return (
    <div className='container mt-5'>
      <div className='row align-items-center'>

        <div className='col-6'>
          <img
            className='p-3 img-fluid'
            src="/education.svg"
            alt="education"
            style={{ width: '70%' }}
          />
        </div>

        <div className='col-6'>
          <h1 className='mb-4'>Free and open market education</h1>

          <p className='mb-3'>
            Learn about investing and trading with simple, easy-to-understand
            resources designed to help you make informed decisions.
          </p>

          <a href="/" className='d-block mb-4'>
            Versity
          </a>

          <p className='mb-3'>
            Explore trending questions, useful insights, and practical knowledge
            to improve your understanding of the financial markets.
          </p>

          <a href="/" className='d-block'>
            Trending Q&A
          </a>
        </div>

      </div>
    </div>
  )
}

