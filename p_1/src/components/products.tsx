type Product={
    products:string[]}
function Products({products}:Product){
    return(
        <div>
            <h2>product list</h2>
            {
                products.map((p,i)=>(
                    <h3 key={i}>{p}</h3>
                ))
            }
        </div>
    )
}

export default Products