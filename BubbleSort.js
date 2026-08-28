const sort = (num)=>{
    for(let i = 0; i < num.length; i++){
        let swap = false;
        for(let j = 0; j < num.length - 1 - i; j++){
            if(num[j] > num[j+1]){
                const temp = num[j+1];
                num[j+1] = num[j];
                num[j] = temp;
                swap = true;
            }
        }
        if(!swap) break;
    }
    return num;

    
}

const num = [2,9,3,5,1,4,2,5];

console.log(sort(num));