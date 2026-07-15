import { useForm } from 'react-hook-form'
import { usePostProductMutation } from '../services/productApi'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router'

const AddProudct = () => {
    const nav = useNavigate()
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    const [postProduct] = usePostProductMutation()

    const onsubmit = async (formData) => {
        try{
            await postProduct(formData).unwrap();
            toast.success('Product added successfully.');
            nav('/')
            console.log("formdata", formData)
        } catch(err){
            console.log(err)
        }
    }

    return (
        <> 
            <form class="max-w-sm mx-auto shadow-md rounded p-4" onSubmit={handleSubmit(onsubmit)}>
                <div class="mb-5">
                    <label for="email-alternative" class="block mb-2.5 text-sm font-medium text-heading">Title</label>
                    <input type="text" {...register('title')} id="email-alternative" class="bg-neutral-secondary-medium border border-gray-400 text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder="" required />
                </div>
                <div class="mb-5">
                    <label for="password-alternative" class="block mb-2.5 text-sm font-medium text-heading">Description</label>
                    <input type="text" {...register('description')} id="password-alternative" class="bg-neutral-secondary-medium border border-gray-400 text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder="" required />
                </div>
                <div class="mb-5">
                    <label for="password-alternative" class="block mb-2.5 text-sm font-medium text-heading">Price</label>
                    <input type="number" {...register('price')} id="password-alternative" class="bg-neutral-secondary-medium border border-gray-400 text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder="" required />
                </div>
                <button type="submit" class="text-white bg-blue-600 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Submit</button>
            </form> 

        </>
    )
}

export default AddProudct