function tableToExcel(){
    var table2excel = new Table2Excel();
    table2excel.export(document.querySelectorAll("table.table"));
}

let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');
let profit = document.getElementById('profit');
let pro = document.getElementById('pro');
//let profite = document.getElementById('profite');

let Mood = 'create'
 let ML;

//get total القدوم با البيانات
function getTotal(){
    if(price.value != ''){
        let result = (+price.value + +taxes.value + +ads.value ) - 
        +discount.value
        total.innerHTML = result
        total.style.background = '#040'
        
    }else{
        total.innerHTML = ''
        total.style.background = '#a00d02'
    }
    return total.innerHTML
}
let results = getTotal()

let dataPro;

if(localStorage.product != null ){
    dataPro = JSON.parse(localStorage.product)

}else{
    dataPro = []
}


function profits(i){
    let table = '';
    
    if(profit.value > 0)
    {
    let prof = (+profit.value - +total.innerHTML)
        pro.innerHTML = prof
        pro.style.background = '#040'
        //profite.classList.add('hide')
    }else{
        pro.innerHTML = ''
         pro.style.background = '#a00d02'
    }

   /* if(profit.value != '')
    {
        let profites = (+profit.value - +total.innerHTML)
        profite.innerHTML = profites
        profite.style.background = '#040'
        pro.classList.add('hide')  
    }
        */
        }
    


// create product انشاء البيانات
submit.onclick = function(){
    newPro = {
       title: title.value.toLowerCase(),
       price: price.value,
       taxes: taxes.value,
       ads: ads.value,
       discount: discount.value,
       total: total.innerHTML,
       count: count.value,
       category: category.value.toLowerCase(),
       profit: profit.value, 
       pro: pro.innerHTML,
      // profite: profite.innerHTML,
    }
    if(title.value != ''&& price.value != ''&& category != ''&& newPro.count < 100)
        {
            if(Mood === 'create')
                {
                    if(newPro.count > 1){
                        for(let i = 0; i < newPro.count; i++){
                            dataPro.push(newPro)
                        }
                    }else{
                        dataPro.push(newPro)
                    }
                }else{
                    dataPro[ML] = newPro
                    Mood = 'create'
                    submit.innerHTML = 'create'
                    count.style.display='block'
                    clearData();
                   
                }                   
                   
                   
                }else{
                    
                }

                //save localStorage تخزين البيانات
                localStorage.setItem('product', JSON.stringify(dataPro))
                ShowData()
                   
                                
        }


//read عرض البيانات

function ShowData(){
        getTotal()
        let table = ''
        for(let i = 0; i < dataPro.length; i++)
            {
        table += `
        <tr>
        <td>${i+1}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td> 
        <td>${dataPro[i].category}</td>
        <td>${dataPro[i].pro}</td>
        
        <td><button onclick='updateData(${i})' id="update">update</button></td>
        <td><button onclick='deleteData(${i})' id="delete">delete</button></td>
        </tr>
              `
        }

            
      

      let tbody = document.getElementById('tbody').innerHTML = table;

        let deleteAll = document.getElementById('deleteAll')
        if(dataPro.length > 0){
          deleteAll.innerHTML = `<button onclick = 'deleteAll()'>delete All(${dataPro.length})</button>`
        }else{
          deleteAll.innerHTML = ''
        }
      }
ShowData()

//clear inputs افراغ النمادج
function clearData(){
title.value = ''
price.value = ''
taxes.value = ''
ads.value = ''
discount.value = ''
total.innerHTML = ''
count.value = ''
category.value = ''
profit.value = ''
pro.innerHTML = ''
}
function deleteAll(){
    if(confirm('Are You Sor From DeleteAll')== true){
    localStorage.clear()
    dataPro.splice(0)
    ShowData()
    }
}

//delete حدف البيانات
function deleteData(i){
    if(confirm('Are You Sor From Deleted')== true){
     dataPro.splice(i,1)
     localStorage.product = JSON.stringify(dataPro)
     ShowData()
    }
}

//update تعديل البيانات
function updateData(i){
 title.value = dataPro[i].title
 price.value = dataPro[i].price
 taxes.value = dataPro[i].taxes
 ads.value = dataPro[i].ads
discount.value = dataPro[i].discount
 getTotal()
 profit.value = dataPro[i].profit
    count.style.display='none';
category.value = dataPro[i].category

    submit.innerHTML = 'update'
    
    Mood = 'update'
    ML = i
    scroll({
        top:0,
        behavior:'smooth'
      }) 
    
    profits(i);

    
 }

//search
let SearchMood = 'title';
function searchMood(id)
{
    let search = document.getElementById('search')
   if(id ==  'SerchTitle')
    {
    SearchMood = 'title'
    search.placeholder = 'Search By Title'
   }
   else{
    SearchMood = 'category'
    search.placeholder = 'Search By Category'
   }
   
   search.focus();
   search.value = ''

}
function SearchData(value)
{
   
let table = ''
      if(SearchMood == 'title' )
{
        for(let i = 0; i < dataPro.length; i++)
            
{
           if(dataPro[i].title.includes(value))
    {  
    table +=`
    <tr>
    <td>${i+1}</td>
    <td>${dataPro[i].title}</td>
    <td>${dataPro[i].price}</td>
    <td>${dataPro[i].taxes}</td>
    <td>${dataPro[i].ads}</td>
    <td>${dataPro[i].discount}</td>
    <td>${dataPro[i].total}</td> 
    <td>${dataPro[i].category}</td>
    <td>${dataPro[i].profit}</td>
    <td><button onclick='updateData(${i})' id="update">update</button></td>
    <td><button onclick='deleteData(${i})' id="delete">delete</button></td>
    </tr>
             `

    }
}









}else{
        for(let i = 0; i < dataPro.length; i++){
           if(dataPro[i].category.includes(value)){
             table += `
             <tr>
             <td>${i+1}</td>
             <td>${dataPro[i].title}</td>
             <td>${dataPro[i].price}</td>
             <td>${dataPro[i].taxes}</td>
             <td>${dataPro[i].ads}</td>
             <td>${dataPro[i].discount}</td>
             <td>${dataPro[i].total}</td> 
             <td>${dataPro[i].category}</td>
             <td><button onclick='updateData(${i})' id="update">update</button></td>
             <td><button onclick='deleteData(${i})' id="delete">delete</button></td>
             </tr>
             `
            }
        }
}

     
}




