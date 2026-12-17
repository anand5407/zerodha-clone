
export default function Stats() {
  return (
    <div className='container mt-5 p-4 mb-5'>
      <div className='row ms-3  p-4'>

        {/* Left Section */}
        <div className='col-6  p-4'>
          <h1 className='mb-4  '>Trust With Confidence</h1>

          <h3 className='mb-2  '>Customer First</h3>
          <p className='mb-4  text-muted  '>
            We put our customers first by providing a simple, transparent,
            and reliable investing experience.
          </p>

          <h3 className='mb-2'>Transparency</h3>
          <p className='mb-4  text-muted'>
            Clear pricing and straightforward information help you make better
            and more confident investment decisions.
          </p>

          <h3 className='mb-2'>Powerful Technology</h3>
          <p className='mb-4  text-muted'>
            Our modern platform delivers fast performance, real-time data,
            and powerful tools for smarter trading.
          </p>

          <h3 className='mb-2'>Secure & Reliable</h3>
          <p className='mb-4 text-muted'>
            Your account and information are protected with secure technology
            designed for a safe trading experience.
          </p>
        </div>

        {/* Right Section */}
        <div className='col-6  p-4'>
          <img
            src='/ecosystem.png'
            alt='ecosystem'
            className='img-fluid mb-4'
            style={{ width: '75%' }}
          />

          <div className='d-flex gap-4  p-4'>
            <a href='/' className='mx-5'>Explore our products</a>
            <a href='/'>Try kite demo</a>
          </div>
        </div>

      </div>
    </div>
  )
}

