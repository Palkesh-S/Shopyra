import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        image: "",
        stock: ""
    });

    const [loading, setLoading] = useState(false);

    // ✅ Controlled fields
    const allowedFields = ["name", "description", "price", "category", "image", "stock"];

    // Load product
    const loadProduct = async () => {
        try {
            setLoading(true);
            const res = await api.get(`/products/${id}`);
            setForm(res.data);
        } catch (error) {
            console.error("Error loading product:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProduct();
    }, []);

    // Handle input
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Handle update
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.put(`/products/update/${id}`, form);
            alert("Product updated successfully!");
            navigate("/admin/products");
        } catch (error) {
            console.error("Error updating product:", error);
        }
    };

    if (loading) {
        return <p className="text-center mt-10">Loading...</p>;
    }

    return (
        <div className='max-w-lg mx-auto mt-10 bg-white p-6 shadow rounded'>
            <h2 className='text-2xl font-bold mb-6'>Edit Product</h2>

            <form onSubmit={handleSubmit} className='space-y-3'>
                {allowedFields.map((key) => (
                    <input
                        key={key}
                        name={key}
                        value={form[key]}
                        onChange={handleChange}
                        placeholder={key}
                        className="w-full p-2 border border-gray-300 rounded"
                    />
                ))}

                <button
                    type='submit'
                    className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
                >
                    Update Product
                </button>
            </form>
        </div>
    );
};

export default EditProduct;