var loadButton = document.querySelector('.header button')
var container = document.querySelector('.container')
var totalBussiness = document.querySelector('.header .extra-details .totalBusiness')
var actionContainer = document.querySelector('.action-container')
var allProductBtn =document.querySelector('#allProductBtn')
var activeProductBtn =document.querySelector('#activeProductBtn')
var inActiveProductBtn =document.querySelector('#inActiveProductBtn')

var products = [
    { productName: "Bold N1 Pro",
      productImage:"https://m.media-amazon.com/images/I/71LIzk0Uj8L._AC_UY327_FMwebp_QL65_.jpg",
      instock: true,
      productPrice: 6798,
      quantity:22
    },
    { productName: "Redmi A4 5G",
      productImage:"https://m.media-amazon.com/images/I/81BGKLI+cWL._AC_UY327_FMwebp_QL65_.jpg",
      instock: true,
      productPrice: 8789,
      quantity:16
    },
    { productName: "OnePlus Nord",
      productImage:"https://m.media-amazon.com/images/I/61Io5-ojWUL._AC_UY327_FMwebp_QL65_.jpg",
      instock: false,
      productPrice: 16999,
      quantity:0
    },
    { productName: "Redmi 13 5G",
      productImage:"https://m.media-amazon.com/images/I/81CQZB2t52L._AC_UY327_FMwebp_QL65_.jpg",
      instock: true,
      productPrice: 11999,
      quantity:11
    },
    { productName: "iQoo Z10x",
      productImage:"https://m.media-amazon.com/images/I/61dau6iyMoL._AC_UY327_FMwebp_QL65_.jpg",
      instock: true,
      productPrice: 14998,
      quantity:9
    },
    { productName: "POCO M6 Plus",
      productImage:"https://m.media-amazon.com/images/I/71vkB1WIouL._AC_UY327_FMwebp_QL65_.jpg",
      instock: false,
      productPrice: 9877,
      quantity:0
    },
    { productName: "Redmi Note 14 Pro",
      productImage:"https://m.media-amazon.com/images/I/819WhrgMP+L._AC_UY327_FMwebp_QL65_.jpg",
      instock: true,
      productPrice: 27999,
      quantity:13
    },
    { productName: "Redmi 14+ Pro 5G",
      productImage:"https://m.media-amazon.com/images/I/71532VSTXdL._AC_UY327_FMwebp_QL65_.jpg",
      instock: true,
      productPrice: 27999,
      quantity:24
    },
    { productName: "Samsung Galaxy",
      productImage:"https://m.media-amazon.com/images/I/41CDymsLqvL._AC_SR120,120_.jpg",
      instock: false,
      productPrice: 97999,
      quantity:0
    },
    { productName: "iPhone 16",
      productImage:"https://m.media-amazon.com/images/G/31/img24/Wireless/Madhav/AugART25/Apple/16e/iPhone_16_4.png",
      instock: true,
      productPrice: 68999,
      quantity:33
    },
    { productName: "Honor 2005G",
      productImage:"https://m.media-amazon.com/images/G/31/img24/Wireless/debarsh/acer/BAU/Honor_200_5G_580x740.png",
      instock: false,
      productPrice: 22999,
      quantity:0
    },
    { productName: "iPhone 16",
      productImage:"https://m.media-amazon.com/images/G/31/img24/Wireless/Madhav/AugART25/Apple/16e/iPhone_16_4.png",
      instock: true,
      productPrice: 68999,
      quantity:26
    },
    { productName: "Honor 2005G",
      productImage:"https://m.media-amazon.com/images/G/31/img24/Wireless/debarsh/acer/BAU/Honor_200_5G_580x740.png",
      instock: true,
      productPrice: 22999,
      quantity:12
    },
    { productName: "iPhone 16",
      productImage:"https://m.media-amazon.com/images/G/31/img24/Wireless/Madhav/AugART25/Apple/16e/iPhone_16_4.png",
      instock: true,
      productPrice: 68999,
      quantity:10
    },
    { 
      productName: "Honor 2005G",
      productImage:"https://m.media-amazon.com/images/G/31/img24/Wireless/debarsh/acer/BAU/Honor_200_5G_580x740.png",
      instock: false,
      productPrice: 22999,
      quantity:0
    },

];

setInterval(()=>{
  let banner = document.querySelector(".discount");
  if (banner){
    banner.style.visibility = (banner.style.visibility == "hidden") ? "visible" : "hidden" ;
    }
},1000)

activeProductBtn.addEventListener('click',()=>{
  allProductBtn.classList.remove('active')
  inActiveProductBtn.classList.remove('active')
  activeProductBtn.classList.add('active')

  let activeProducts = products.filter((product)=>product.instock === true)
  container.innerHTML = ''
  activeProducts.map((product) => {
        let cardDiv = document.createElement('div');
        cardDiv.classList.add('card');

        let imgEle = document.createElement('img');
        imgEle.setAttribute('src', product.productImage);
        cardDiv.appendChild(imgEle);

        let h2Ele = document.createElement('h2');
        h2Ele.innerHTML = product.productName;
        cardDiv.appendChild(h2Ele);

        let detailsDiv = document.createElement('div');
        detailsDiv.classList.add('details');

        let availableP = document.createElement('p');
        if(product.instock) {
            availableP.innerHTML = 'In Stock';
            availableP.classList.add('available');
        }else{
            availableP.innerHTML = 'Out of Stock';
            availableP.classList.add('not-available');
        }

        availableP.innerHTML += " ("+product.quantity+")"

        let priceP = document.createElement('p');
        priceP.innerHTML = 'Rs.' + product.productPrice;
        priceP.classList.add('price');

        detailsDiv.appendChild(availableP);
        detailsDiv.appendChild(priceP);

        cardDiv.append(detailsDiv);
        container.appendChild(cardDiv);

    })
    let totalBussiness1 = activeProducts.reduce((total,product)=>{
      return total + (Number.parseInt(product.productPrice) * Number(product.quantity))
    },0)
    totalBussiness.style.display = 'block'
    totalBussiness.innerHTML = 'Rs. '+totalBussiness1
    actionContainer.style.display = 'flex'
})

inActiveProductBtn.addEventListener('click',()=>{
  allProductBtn.classList.remove('active')
  activeProductBtn.classList.remove('active')
  inActiveProductBtn.classList.add('active')

  let activeProducts = products.filter((product)=>product.instock == false)
  container.innerHTML = ''
  activeProducts.map((product) => {
        let cardDiv = document.createElement('div');
        cardDiv.classList.add('card');

        let imgEle = document.createElement('img');
        imgEle.setAttribute('src', product.productImage);
        cardDiv.appendChild(imgEle);

        let h2Ele = document.createElement('h2');
        h2Ele.innerHTML = product.productName;
        cardDiv.appendChild(h2Ele);

        let detailsDiv = document.createElement('div');
        detailsDiv.classList.add('details');

        let availableP = document.createElement('p');
        if(product.instock) {
            availableP.innerHTML = 'In Stock';
            availableP.classList.add('available');
        }else{
            availableP.innerHTML = 'Out of Stock';
            availableP.classList.add('not-available');
        }

        availableP.innerHTML += " ("+product.quantity+")"

        let priceP = document.createElement('p');
        priceP.innerHTML = 'Rs.' + product.productPrice;
        priceP.classList.add('price');

        detailsDiv.appendChild(availableP);
        detailsDiv.appendChild(priceP);

        cardDiv.append(detailsDiv);
        container.appendChild(cardDiv);

    })
    let totalBussiness1 = activeProducts.reduce((total,product)=>{
      return total + (Number.parseInt(product.productPrice) * Number(product.quantity))
    },0)
    totalBussiness.style.display = 'block'
    totalBussiness.innerHTML = 'Rs. '+totalBussiness1
    actionContainer.style.display = 'flex'
  
})

allProductBtn.addEventListener('click',()=>{
  allProductBtn.classList.add('active')
  inActiveProductBtn.classList.remove('active')
  activeProductBtn.classList.remove('active')

  container.innerHTML = ''
  products.map((product) => {
        let cardDiv = document.createElement('div');
        cardDiv.classList.add('card');

        let imgEle = document.createElement('img');
        imgEle.setAttribute('src', product.productImage);
        cardDiv.appendChild(imgEle);

        let h2Ele = document.createElement('h2');
        h2Ele.innerHTML = product.productName;
        cardDiv.appendChild(h2Ele);

        let detailsDiv = document.createElement('div');
        detailsDiv.classList.add('details');

        let availableP = document.createElement('p');
        if(product.instock) {
            availableP.innerHTML = 'In Stock';
            availableP.classList.add('available');
        }else{
            availableP.innerHTML = 'Out of Stock';
            availableP.classList.add('not-available');
        }

        availableP.innerHTML += " ("+product.quantity+")"

        let priceP = document.createElement('p');
        priceP.innerHTML = 'Rs.' + product.productPrice;
        priceP.classList.add('price');

        detailsDiv.appendChild(availableP);
        detailsDiv.appendChild(priceP);

        cardDiv.append(detailsDiv);
        container.appendChild(cardDiv);

    })
    let totalBussiness1 = products.reduce((total,product)=>{
      return total + (Number.parseInt(product.productPrice) * Number(product.quantity))
    },0)
    totalBussiness.style.display = 'block'
    totalBussiness.innerHTML = 'Rs. '+totalBussiness1
    actionContainer.style.display = 'flex'
})

loadButton.addEventListener('click', () => {
    products.map((product) => {
        let cardDiv = document.createElement('div');
        cardDiv.classList.add('card');

        let imgEle = document.createElement('img');
        imgEle.setAttribute('src', product.productImage);
        cardDiv.appendChild(imgEle);

        let h2Ele = document.createElement('h2');
        h2Ele.innerHTML = product.productName;
        cardDiv.appendChild(h2Ele);

        let detailsDiv = document.createElement('div');
        detailsDiv.classList.add('details');

        let availableP = document.createElement('p');
        if(product.instock) {
            availableP.innerHTML = 'In Stock';
            availableP.classList.add('available');
        }else{
            availableP.innerHTML = 'Out of Stock';
            availableP.classList.add('not-available');
        }

        availableP.innerHTML += " ("+product.quantity+")"

        let priceP = document.createElement('p');
        priceP.innerHTML = 'Rs.' + product.productPrice;
        priceP.classList.add('price');

        detailsDiv.appendChild(availableP);
        detailsDiv.appendChild(priceP);

        cardDiv.append(detailsDiv);
        container.appendChild(cardDiv);

    })
    let totalBussiness1 = products.reduce((total,product)=>{
      return total + (Number.parseInt(product.productPrice) * Number(product.quantity))
    },0)
    totalBussiness.style.display = 'block'
    totalBussiness.innerHTML = 'Rs. '+totalBussiness1
    actionContainer.style.display = 'flex'
})