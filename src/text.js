// 1.Write a function to merge two arrays and remove duplicates without using Set.
function mergeRemove(arr1,arr2){
    let result = [];
    let merged =arr1.concat(arr2);

    for (let item of merged){
        if(!result.includes(item)){
            result.push(item)
        }
    }
    return result;
}
console.log(mergeRemove([1,2,3,4] ,[3,4,5,6]));