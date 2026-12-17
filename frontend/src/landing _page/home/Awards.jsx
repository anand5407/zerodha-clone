import React from 'react'

export default function Awards() {
  return (
    <div className='container mt-5'>
      <div className='row align-items-center'>
        <div className='col-6 p-5'>
          <img src="/largestBroker.svg" alt="Largest stock brokerage" />
        </div>
        <div className='col-6 p-5 mt-5'>
          <h1>largest stock brockrage in India</h1>
          <p className='mb-5'>A simple and powerful platform for investing in the stock market. Track your portfolio, discover investment opportunities, place orders, and manage your investments—all from one easy-to-use dashboard.</p>
          <div className='row'>
            <div className='col-6'>
            <ul>
              <li><p>Easy and Fast Trading</p></li>
              <li><p>Real-Time Market Data</p></li>
              <li><p>Advanced Trading Charts</p></li>
            </ul>
            </div>
            <div className='col-6'>
              <ul>
               <li><p>Stocks</p></li>
               <li><p>Mutual Funds</p></li>
               <li><p>ETFs</p></li>
              </ul>
            </div>
          </div>
          <img src="/pressLogos.png" alt="press logo" style={{width:'90%'}}/>
        </div>
      </div>
    </div>
  )
}
