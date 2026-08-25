
const sort = (num)=>{
    for(let i = 1; i < num.length; i++){
        const key = num[i];
        let j = i - 1;
        while(j >= 0 && num[j] > key){
            num[j+1] = num[j];
            j--;
        }
        num[j+1] = key;
    }

    return num;
}

const num = [2,9,3,5,1,4,2,5];

console.log(sort(num));