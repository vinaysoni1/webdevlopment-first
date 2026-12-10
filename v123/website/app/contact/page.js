import React from 'react'
import Script from 'next/script'

const Conatact = () => {
  return (
    <div>
      <Script>
        {`alert("Welcome to contact page");`}
      </Script>
      this is a  contact
    </div>
  )
}

export default Conatact
export const metadata = {
  title: "Conatact Facebook - Connect the World",
  description: "This is a Conatact Facebook",
};
