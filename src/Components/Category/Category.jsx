import React from 'react'
import Heading from '../Heading/Heading'
import FruitsCat from '../../assets/fruits-and-veggies.png'
import SeaFoodCat from '../../assets/meat-and-seafood.png'
import DairyEggCat from '../../assets/dairy-and-eggs.png'
import Button from '../Button/Button'
import { Link } from 'react-router-dom'

const Category = () => {

    const renderCards = category.map(card => {
        return (
            // cards
            <div className='flex-1 basis-[300px]   category-wrap md:mt-55 sm:mt-80 mt-60 sm:p-8 p-5 md:p-0' key={card.id}>
                {/* card image */}
                <div className=' min-h[30vh] w-full relative -mb-10'>
                    <img src={card.image} className='absolute bottom-0'/>
                </div>

                {/* card content */}
                <div className='bg-zinc-100 pt-17 p-8 rounded-xl'>
                    <h3 className='text-zinc-800 lg:text-3xl md:text-xl font-bold'>{card.title}</h3>
                    <p className='text-zinc-600 mt-3 mb-9 md:text-sm lg:text-xl'>{card.description}</p>

                    <Link to ={card.path} className='bg-gradient-to-b from-orange-500 to-orange-600 text-white px-6 py-2 rounded-lg md:text-lg ml-3 hover:scale-105 hover:to-orange-700 transition-all duration-300 cursor-pointer'>See All</Link>
                </div>
            </div>
        )
    })

  return (
    <section>
        <div className='py-20 mx-auto max-w-[1400px] px-10 '>
            <Heading highlight="Shop" heading="by Category"/>

            {/* category cards */}

            <div className='grid md:grid-cols-3 grid-cols-1 lg:gap-10 md:gap-5'>
                {renderCards}
            </div>
        </div>
    </section>
  )
}

export default Category;

const category = [
    {
        id: 1,
        title: 'Fruits & Veggies',
        description: 'High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.',
        image: FruitsCat,
        path: '/fruits',
    },
    {
        id: 2,
        title: 'Meat & SeaFood',
        description: 'Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.',
        image: SeaFoodCat,
        path: '/seafood',
    },
    {
        id: 3,
        title: 'Dairy & Eggs',
        description: 'Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.',
        image: DairyEggCat,
        path: '/dairy',
    }
]
