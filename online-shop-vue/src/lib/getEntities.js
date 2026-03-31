export const getEntities = (data = [], callback) => {
    if (data.length) {
         const _products = []
        for (const index in items) {
            console.log(items[index]);
            const responseProduct = await getProducts(items[index].product_id)
            if (responseProduct) {
                _products.push(responseProduct.data[0]);                
            }

        }
        
		if (_products.length) {
			products.value = getObjectMap(_products)
		}
            
    }
}