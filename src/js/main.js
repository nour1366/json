const fetchproducts = async () => {    
    let products =[];
    try {
      let data  = await fetch('https://fakestoreapi.com/products');
       let res = await data.json();
     products= res.map((item)=>{
        return `<div class="product w-[40%] p-[20px] box-order">
         <h1 class="text-center text-[28px] my-3 capitalize">${item.title}</h1>
         <h2 class="text-center text-[28px] my-3 capitalize">$${item.price}</h2>
         <h3 class="text-center text-[28px] my-3">${item.description}</h3>
         <h4 class="text-center text-[28px] my-3 capitalize">${item.category}</h4>
         <img src="${item.image}" alt="" class="w-[70%] block mx-auto">
         <div class="flex flex-wrap justify-between p-[20px] box-order">
          <h1  class="text-center text-[28px] my-3 capitalize">Rate: ${item.rating.rate}</h1>
          <h2 class="text-center text-[28px] my-3 capitalize">Count: ${item.rating.count }</h2>
         </div>
        </div>`;
     });
      document.querySelector('.products').innerHTML = products.join('');
    }
    catch(err){
      console.log(err.message);
    }   
};
fetchproducts();
    