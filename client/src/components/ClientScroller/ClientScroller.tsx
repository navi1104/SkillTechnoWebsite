import Marquee from "react-fast-marquee";
import styles from "./ClientScroller.module.scss"



import React from 'react'

const clientLogos = [

  { name: "Apple", logo: "https://cdn.worldvectorlogo.com/logos/apple-11.svg" },
  { name: "Nike", logo: "https://cdn.worldvectorlogo.com/logos/nike.svg" },
  { name: "Adidas", logo: "https://cdn.worldvectorlogo.com/logos/adidas.svg" },
  { name: "Puma", logo: "https://cdn.worldvectorlogo.com/logos/puma.svg" },
  { name: "Sony", logo: "https://cdn.worldvectorlogo.com/logos/sony.svg" },
  { name: "WWF", logo: "https://cdn.worldvectorlogo.com/logos/wwf-logo.svg" },
  { name: "Apple", logo: "https://cdn.worldvectorlogo.com/logos/apple-11.svg" },
  { name: "Nike", logo: "https://cdn.worldvectorlogo.com/logos/nike.svg" },
  { name: "Adidas", logo: "https://cdn.worldvectorlogo.com/logos/adidas.svg" },
  { name: "Puma", logo: "https://cdn.worldvectorlogo.com/logos/puma.svg" },
  { name: "Sony", logo: "https://cdn.worldvectorlogo.com/logos/sony.svg" },

];



const ClientScroller = () => {
  return (
    <section className={styles.clientScroller}>
  <h2>Trusted By Leading Businesses</h2>
  <Marquee speed={50} gradient={false}>
    {clientLogos.map((client, idx) => (
      <div className={styles.logoWrapper} key={idx}>
        <img src={client.logo} alt={client.name} />
      </div>
    ))}
  </Marquee>
</section>
  )
}

export default ClientScroller




