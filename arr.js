const arr = [1,2,3,4,4,4,5,6,6];


const duplicateCount = (arr)=> {
    const hashMap = {};
    const set = new Set();

    for(let num of arr){
        if(hashMap[num] === undefined) {
            hashMap[num] = 1
        }
        else{
            if(!set.has(num)){
                set.add(num)
            }
        }
    }
    return set.size
}

console.log(duplicateCount(arr)) 