import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

const ProductList = () => {

    const [products, setProducts] = useState([])

    const loadProducts = async () => {
        const response = await api.get("/products")
        setProducts(response.data.products)
    }

    const deleteProduct = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete?");
        if (!confirmDelete) return;

        try {
            await api.delete(`/products/delete/${id}`)
            loadProducts()
        } catch (error) {
            console.error("Error deleting product", error)
        }
    }

    useEffect(() => {
        loadProducts()
    }, [])

    return (
        <div className='max-w-5xl mx-auto mt-10 px-4'>
            
            {/* Header */}
            <div className='flex justify-between items-center mb-6'>
                <h2 className='text-3xl font-bold text-gray-800'>Products</h2>
                <Link 
                    to='/admin/products/add' 
                    className='bg-blue-500 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-600 transition'
                >
                    + Add Product
                </Link>
            </div>

            {/* Table Container */}
            <div className='bg-white shadow-md rounded-lg overflow-hidden'>
                <table className='w-full text-left'>
                    
                    {/* Table Head */}
                    <thead className='bg-gray-100 text-gray-700 uppercase text-sm'>
                        <tr>
                            <th className='px-6 py-3'>Name</th>
                            <th className='px-6 py-3'>Price</th>
                            <th className='px-6 py-3'>Stock</th>
                            <th className='px-6 py-3 text-center'>Actions</th>
                        </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody className='divide-y'>
                        {products.map((product) => (
                            <tr 
                                key={product._id} 
                                className='hover:bg-gray-50 transition'
                            >
                                <td className='px-6 py-4 font-medium text-gray-800'>
                                    {product.name}
                                </td>

                                <td className='px-6 py-4 text-gray-600'>
                                    ₹{product.price}
                                </td>

                                <td className='px-6 py-4'>
                                    <span className={`px-2 py-1 rounded text-sm ${
                                        product.stock > 0 
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                    }`}>
                                        {product.stock}
                                    </span>
                                </td>

                                <td className='px-6 py-4 flex justify-center gap-4'>
                                    <Link 
                                        to={`/admin/products/edit/${product._id}`}
                                        className='text-blue-500 hover:underline'
                                    >
                                        Edit
                                    </Link>

                                    <button 
                                        onClick={() => deleteProduct(product._id)}
                                        className='text-red-500 hover:underline'
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Empty State */}
                {products.length === 0 && (
                    <p className='text-center py-6 text-gray-500'>
                        No products found
                    </p>
                )}
            </div>
        </div>
    )
}

export default ProductList