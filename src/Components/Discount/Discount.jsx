import React from 'react'
import Button from '../Button/Button'
import FreshFruits from '../../assets/fresh-fruits.png'

const Discount = () => {
  return (
    <section className='bg-zinc-100 max-w-[1320px] mx-auto rounded-lg ' >
        <div className='md:bg-transparent bg-zinc-100 py-10 flex md:flex-row flex-col bg-right bg-contain bg-no-repeat px-10 ' style={{backgroundImage: `url(${FreshFruits})`}}>
            <span className='md:text-9xl text-5xl text-orange-500 font-bold transform md:-rotate-90 md:self-center'>20%</span>
            <div className='max-w-[700px]'>
                <h3 className='md:text-7xl text-4xl text-zinc-800 font-bold'>First Order Discount!</h3>
                <p className='text-zinc-600 my-6'>Enjoy an exclusive first order discount on our grocery website! Shop fresh essentials and save big on your first purchase. 
                </p>

                <Button content="Get a Discount"/>

            </div>
        </div>
    </section>
  )
}

export default Discount
