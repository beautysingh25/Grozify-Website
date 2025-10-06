import React from 'react'
import Heading from '../Heading/Heading'
import {FaHeart, FaLeaf, FaSeedling, FaShieldAlt} from 'react-icons/fa'
import Basket from '../../assets/basket-full-vegetables.png'

const Values = () => {

    const leftValues = value.slice(0, 2).map(item => {
        return (
            <div  key={item.id} className='flex md:flex-row-reverse flex-row items-center gap-7'>
                <div>
                    <span className='flex justify-center items-center bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full md:text-3xl text-2xl text-white'>{item.icon}</span>
                </div>

                <div className='md:text-right text-left'>
                    <h3 className='text-zinc-800 md:text-3xl text-2xl font-bold'>{item.title}</h3>
                    <p className='text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })

    const rightValues = value.slice(2).map(item => {
        return (
            <div key={item.id} className='flex items-center gap-7'>
                <div>
                    <span className='flex justify-center items-center bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full md:text-3xl text-2xl text-white'>{item.icon}</span>
                </div>

                <div className='text-left'>
                    <h3 className='text-zinc-800 md:text-3xl text-2xl font-bold'>{item.title}</h3>
                    <p className='text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })


  return (
    <section>
        <div className='max-w-[1400px] mx-auto px-10 md:py-20 py-2'>
            <Heading highlight="Our" heading="Values"/>

            <div className='flex md:flex-row flex-col md:mt-30 mt-15 gap-10'>
                {/* left values */}
                <div className='md:min-h-100 flex  flex-col justify-between gap-10'>
                    {leftValues}
                </div>

                {/* middle image */}
                <div  className='md:w-1/2 hidden md:block'>
                    <img src={Basket} />
                </div>

                {/* right values */}
                <div className='md:min-h-100 flex  flex-col justify-between gap-10'>
                    {rightValues}
                </div>
            </div>
        </div>
    </section>
  )
}

export default Values;

const value = [
    {
        id: 1,
        title: "Trust",
        para: "It is a long established fact that a reader will be distracted by the readable.",
        icon: <FaHeart />
    },
    {
        id: 2,
        title: "Always Fresh",
        para: "It is a long established fact that a reader will be distracted by the readable.",
        icon: <FaLeaf/>
    },
    {
        id: 3,
        title: "Food Safety",
        para: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        icon: <FaShieldAlt/>
    },
    {
        id: 4,
        title: "100% Organic",
        para: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        icon: <FaSeedling/>
    }
]
