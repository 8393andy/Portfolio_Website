import React from 'react'

const Contact = () => {
  return (
    <div id = "contact" className = "flex min-h-screen w-full flex-col items-center justify-center gap-16 p-8">
      <h1 className = "text-center text-6xl font-light text-[#1E293B]">Contact Me</h1>

      <form className = "flex w-full max-w-md flex-col gap-8 rounded-lg p-6 md:max-w-lg lg:max-w-xl">
        <div className = "flex flex-col gap-4">
          <input type = "text" placeholder="Your Name" className = "rounded-lg border-2 border-[#1E293B] px-4 py-3 text-lg outline-none transition-all duration-200 hover:bg-[#F1F5F9] focus:ring-2 focus:ring-[#1E293B]"></input>
          <input type = "text" placeholder="Your Email" className = "rounded-lg border-2 border-[#1E293B] px-4 py-3 text-lg outline-none transition-all duration-200 hover:bg-[#F1F5F9] focus:ring-2 focus:ring-[#1E293B]"></input>

        </div>
        <textarea placeholder = "Your Message" className = "h-32 w-full resize-none rounded-lg border-2 border-[#1E293B] px-4 py-3 text-lg outline-none transition-all duration-200 hover:bg-[#F1F5F9] focus:ring-2 focus:ring-[#1E293B]"></textarea>
        <button className = "rounded-lg border-2 border-[#1E293B] bg-[#334155] px-6 py-3 font-semibold text-white transition-all duration-200 hover:bg-[#111827]">Send Message</button>
      </form>
      
    </div>
  )
}

export default Contact
