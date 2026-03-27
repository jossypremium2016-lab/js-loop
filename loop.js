// alert('i don they work')
for(let i = 50; i>=1; i--){
    if(i % 3 == 0 && i % 5 == 0){
          show.innerHTML += `<p>${i} is fixbuzz</p>`
    }else if ( i % 5 == 0 ){
         show.innerHTML += `<p>${i} is fix</p>`
    }else if ( i % 3 ==0){
         show.innerHTML += `<p>${i} is buzz</p>`
    }
     else {
         show.innerHTML += `<p>${i} is fixbuzzpop</p>`
     } 
} 
for ( d = 30; d >=1; d--){
    if (d % 4 ==0){
        show.innerHTML += `<p>${d} four</P>`
    }
    else{
         show.innerHTML += `<p style >${d} other</P>`
    }
}

for ( i = 1 ; i <= n; i--){
    factorial = factorial * 1;
    console.log('factorial is:',factorial);
    
}