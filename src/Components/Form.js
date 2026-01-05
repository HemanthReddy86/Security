import React from 'react'

const Form = () => {
  return (
    <form className='grid grid-cols-1 md:grid-cols-2 space-y-2 gap-0 md:gap-x-4'>
        <input type="text" placeholder='Full Name' className='p-2 border border-gray-400 bg-gray-100'/>
        <input type="email" placeholder='Email ' className='p-2 border border-gray-400 bg-gray-100'/>
        <input type="tel" placeholder='Phone Number' className='p-2 border border-gray-400 bg-gray-100'/>
        <input type="text" placeholder='Industry' className='p-2 border border-gray-400 bg-gray-100'/>
        <input type="text" placeholder='Company Name' className='p-2 border border-gray-400 bg-gray-100'/>
        <input type="text" placeholder='Type of Service' className='p-2 border border-gray-400 bg-gray-100'/>
        <input type="text" placeholder='Number of Guards' className='p-2 border border-gray-400 bg-gray-100'/>
        <input type="text" placeholder='Address' className='p-2 border border-gray-400 bg-gray-100'/>
        <input type="text" placeholder='City' className='p-2 border border-gray-400 bg-gray-100'/>
        <input type="text" placeholder='State' className='p-2 border border-gray-400 bg-gray-100'/>
        <textarea placeholder='Your Message' className='p-2 md:col-span-2 border border-gray-400 bg-gray-100' rows={4}></textarea>
        <button type="submit" className='md:col-span-2 bg-sky-500 text-white px-4 py-2 hover:bg-sky-700 cursor-pointer w-full'>Submit</button>
    </form>
  )
}

export default Form