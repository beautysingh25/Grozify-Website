import React from 'react'
import Grocery from '../../assets/grocery.png'
import Button from '../Button/Button'


const Hero = () => {
  return (
    <section className=' min-h-screen min-w-screen'>
        <div className='max-w-[1400px] mx-auto px-10 md:flex-row flex-col flex items-center'>
            {/* HERO CONTENT */}
            <div className='flex-1 mt-25'>
                <span className='bg-orange-100 text-orange-500 md:text-lg px-5 py-2 rounded-full'>Export Best Quality...</span>

                <h1 className='md:block hidden md:text-5xl/15 text-3xl/10 font-bold m-3 '>Tasty Organic <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>veggies</span>  In Your City</h1>

                <h1 className='sm-block md:hidden  md:text-5xl/15 text-3xl/10 font-bold m-3 '>Tasty Organic <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>veggies</span> <br />  In Your City</h1>


                <p className='text-zinc-600 pl-3 md:text-lg mb-8 max-w-[530px]'>Bred for a high content of beneficial substances. Our products are all fresh and healthy.</p>
                <Button content="Shop Now"/>
            </div>

            {/* hero image */}
            <div className='flex-1 md:mt-25 mt-8'>
                <img className='md:h-140 h-70' src={Grocery} alt="Hero Image" />
            </div>

        </div>
    </section>
  )
}

export default Hero
