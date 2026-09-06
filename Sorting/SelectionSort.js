const selectionSort = (arr) =>{
    console.log("Unsorted array = ",arr);
    for(let i = 0; i < arr.length; i++){
        let minIndex = i;
        for(let j = i+1; j < arr.length; j++){
            if(arr[j] < arr[minIndex]){
                minIndex = j;
            }
        }
        const temp = arr[i];
        console.log(temp);
        arr[i] = arr[minIndex];
        console.log(arr[i]);
        arr[minIndex] = temp;
        console.log("Iteration " + i + " arr = "+arr);
    }

    return arr;
}

console.log(selectionSort([6,2,1,4,3,2]))

// Time complexity : Best , Average and Worst all cases are  O(n^2)