for( i =1; i<=50; i++){
    console.log(i);
    if(i % 5==0 && i%3 ==0){
        show.innerHTML += `<p style="color: black;">${i} is fizzbuzz</p>`;
    }
    else if (i % 5 ==0){
        show.innerHTML += `<p style="color: green;">${i} is buzz</p>`;
    }

    else if (i % 3 ==0 ){
    show.innerHTML += `<p style="color: blue;">${i} is fizz</p>`;
    }
    
    else{
        show.innerHTML += `<p style="color: red;">${i}</p>`;
    }
}