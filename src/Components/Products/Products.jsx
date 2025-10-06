import React, { useState } from 'react'
import Heading from '../Heading/Heading'
import ProductList from '../ProductList/productLists'
import Cards from '../Cards/Cards'
import { Link } from 'react-router-dom'

const Products = () => {

    const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'SeaFood'];
    const [activeTab, setActiveTab] = useState('All');

    let filteredItems = activeTab === 'All' ? ProductList : ProductList.filter(item => item.category === activeTab);

    const renderCards = filteredItems.slice(0, 8).map(product => {
        return (
            <Cards 
            image={product.image}
            name={product.name}
            price={product.price}
            />
        )
    })

  return (
    <section>
        <div className='max-w-[1400px] mx-auto px-10 py-20'>
            <Heading highlight="Our" heading="Products"/>

            {/* product tabs */}
            <div className='flex flex-wrap gap-3 justify-center mt-10'>
                {categories.map(category => {
                    return (
                        <button key={category} 
                        className={`px-5 py-2 text-lg rounded-lg cursor-pointer ${activeTab === category ? 'bg-gradient-to-b from-orange-400 to-orange-500' : 'bg-zinc-100'}`} onClick={() => setActiveTab(category)}>
                            {category}
                        </button>
                    )
                })}
            </div>


            {/* product listing */}

            <div className='grid md:grid-cols-4 grid-cols-1 gap-9 mt-20'>
                {renderCards}
            </div>

            {/* view all */}
            <div className='mt-15 mx-auto w-fit'>
                <Link to="/viewAll" 
                className='bg-gradient-to-b from-orange-500 to-orange-600 text-white px-6 py-2 rounded-lg md:text-lg ml-3 hover:scale-105 hover:to-orange-700 transition-all duration-300 cursor-pointer'> View All</Link>
            </div>
        </div>
    </section>
  )
}

export default Products;


