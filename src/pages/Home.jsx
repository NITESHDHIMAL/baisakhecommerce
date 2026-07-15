import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { useGetProductByCategoryQuery, useGetProductQuery, useGetSearchProductQuery } from '../services/productApi';
import { useGetCategoryQuery } from '../services/categoryApi';

const Home = () => {
    const {id} = useParams()
    const nav = useNavigate()
    const { search } = useLocation();
    const { data:product } = useGetProductQuery();
    const { data: category } = useGetCategoryQuery();
    const { data: searchProudct } = useGetSearchProductQuery(search)
    const { data: catgoryData } = useGetProductByCategoryQuery(id)


    let productData;

    if(search && searchProudct){
        productData = searchProudct;
    } else if(id && catgoryData){
        productData = catgoryData;
    } else{
        productData = product;
    }



    return (
        <>

            <form class="max-w-md mx-auto"
            onSubmit={(e)=>{
                e.preventDefault();
                nav('/?q=' + e.target.search.value)
            }}
            >
                <label for="search" class="block mb-2.5 text-sm font-medium text-heading sr-only ">Search</label>
                <div class="relative">
                    <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg class="w-4 h-4 text-body" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></svg>
                    </div>
                    <input type="search" name='search' id="search" class="block w-full p-3 ps-9 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body" placeholder="Search" required />
                    <button type="button" class="absolute end-1.5 bottom-1.5 text-white bg-brand hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded text-xs px-3 py-1.5 focus:outline-none">Search</button>
                </div>
            </form>

            <select name="" id=""
            onChange={(e)=>nav('/' + e.target.value)}
            >
                {category?.map((cat) => (
                    <option value={cat?.slug}>{cat?.name}</option>
                ))}
            </select>

            <select name="" id=""
            onChange={(e)=>nav('/?order=' + e.target.value + '&sortBy=price')}
            >
                <option value="asc">Asc</option>
                <option value="desc">Desc</option>
            </select>

            <section className="bg-white py-12 text-gray-700 sm:py-16 lg:py-20">
                <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-md text-center">
                        <h2 className="font-serif text-2xl font-bold sm:text-3xl">Fresh Fruits & Vegetables</h2>
                    </div>

                    <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4 lg:mt-16">

                        {/* {data?.products?.map((data, i) => ( */}
                        {/* {searchProudct?.products?.map((data, i) => ( */}
                        {/* {catgoryData?.products?.map((data, i) => ( */}
                        {productData?.products?.map((data, i) => (
                            <article key={i} className="relative flex flex-col overflow-hidden rounded-lg border">
                                <div className="aspect-square overflow-hidden">
                                    <Link to={`/${data?.id}`}>
                                        <img className="h-full w-full object-cover transition-all duration-300 group-hover:scale-125" src={data?.images[0]} alt="" />
                                    </Link>
                                </div>
                                <div className="absolute top-0 m-2 rounded-full bg-white">
                                    <p className="rounded-full bg-emerald-500 p-1 text-[8px] font-bold uppercase tracking-wide text-white sm:py-1 sm:px-3">Sale</p>
                                </div>
                                <div className="my-4 mx-auto flex w-10/12 flex-col items-start justify-between">
                                    <div className="mb-2">
                                        <p className="mr-3 text-sm font-semibold">{data?.price}</p>
                                        <p className="text-xs text-gray-400"> {data?.description}</p>
                                    </div>
                                    <h3 className="mb-2 text-sm text-gray-400">{data?.title}</h3>
                                </div>
                                <button className="group mx-auto mb-2 flex h-10 w-10/12 items-stretch overflow-hidden rounded-md text-gray-600">
                                    <div className="flex w-full items-center justify-center bg-gray-100 text-xs uppercase transition group-hover:bg-emerald-600 group-hover:text-white">Add</div>
                                    <div className="flex items-center justify-center bg-gray-200 px-5 transition group-hover:bg-emerald-500 group-hover:text-white">+</div>
                                </button>
                            </article>
                        ))}
                    </div>
                </div>
            </section>



        </>
    )
}

export default Home