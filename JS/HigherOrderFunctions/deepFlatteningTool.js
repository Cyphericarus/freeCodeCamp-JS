const type = ele => typeof ele === 'object' ? (Array.isArray(ele) ? 'array' : 'object') : typeof ele;

const steamrollArray = nested => {
    const flat = [];

    const helper = arr => {
        arr.forEach(ele => {
            if (type(ele) === 'array')
                helper(ele);

            else if (type(ele) !== undefined)
                flat.push(ele);
        });
    };

    helper(nested);
    
    return flat;
}

console.log(steamrollArray([[1], [], [2, [3]]]));
console.log(steamrollArray([1, { "foo": "bar" }, [2]]));
console.log(steamrollArray([1, [2], [3, [[4]]]]));
