/*
 Tittle: Product of Array Except Self
 Description: Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].
 Author : Asif Mia
 Date: 26-June-2024
*/

const productExceptSelf = (num) => {
    const output = [];
    let initialProduct = 1;
    for (let i = 1; i < num.length; i++){
        initialProduct *= numbers[i]
    }
    output.push(initialProduct);
    for (let i = 1; i< num.length; i++){
        const prevIndex = i - 1;
        const product = (output[prevIndex] / num[i])*num[prevIndex];
        output.push(product);
    }
    return output;
}

const numbers = [5,6,10,2];
console.log(productExceptSelf(numbers));