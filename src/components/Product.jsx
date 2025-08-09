const ProductCard = () => {
    return (
        <section className="bg-gray-100">
            <h1 className="text-2xl font-bold p-10 bg-gray-100">Switch to Mac .</h1>
            <div className="bg-gray-100 flex justify-center" >

                <img className="rounded-lg " src="https://www.apple.com/assets-www/en_WW/mac/feature_card_boc/large/performance_super_bbe2e1643.jpg" alt="" />
                
            </div>
            <div className=" flex justify-center bg-gray-100">
                <button className="mt-7 bg-blue-200 p-2 rounded-lg hover:bg-blue-400 mb-10">Shop Now</button>

            </div>
            
        </section>
    );
};
export default ProductCard;