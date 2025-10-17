export class HashMap {
    constructor(loadFactor = .75, capacity = 16) {
        this.loadFactor = loadFactor;
        this.capacity = capacity;
        this.buckets = new Array(this.capacity).fill(undefined);
        this.size = capacity
    }

    // Create a hash from the key
    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        return hashCode;
    }

    // Set a value in the hash map
    set(key, value) {
        const index = this.hash(key)
        // console.log(index)

        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }

        this.buckets[index] = [key, value];
        
        const loadAmount = this.loadFactor * this.size;
        
        if (this.length() >= loadAmount) {
            const newArray = new Array(this.capacity).fill(undefined)
            this.buckets = this.buckets.concat(newArray);

            this.size = this.size * 2;
        }

    }

    // get(key) takes one argument as a key and returns the value that is assigned to this key. If a key is not found, return null
    get(key) {
        const index = this.hash(key);

        if (this.buckets[index] === undefined) {
            return null;
        }

        if (this.buckets[index][0] === key) {
            return this.buckets[index];
        }

        return null;
    }

    // Returns true if key is in the hash map
    has(key) {
        const index = this.hash(key);

        console.log(index)

        if (this.buckets[index] !== undefined) {
            if (this.buckets[index][0] === key) {
                return true;
            }
        }

        return false;
    }

    // Removes value from the hash map if the key is in the hash map
    remove(key) {
        const index = this.hash(key);

        if (this.buckets[index] !== undefined) {
            if (this.buckets[index][0] === key) {
                this.buckets[index] = undefined
            }
        }
    }

    // length() returns the number of stored keys in the hash map
    length() {
        let count = 0;

        this.buckets.forEach(bucket => {
            if (bucket !== undefined) count += 1
        }
        )

        return count;
    }

    // clear() removes all entries in the hash map
    clear() {
        this.buckets = new Array(this.capacity).fill(undefined);
    }

    // keys() returns an array containing all the keys inside the hash map
    keys() {
        const nonUndefinedIndices = this.buckets.reduce((accumulator, currentValue, index) => {
            if (currentValue !== undefined) {
                accumulator.push(currentValue[0]);
                // console.log(accumulator)
            }
            return accumulator;
        }, []);

        return nonUndefinedIndices;
    }

    // values() returns an array containing all the values
    values() {
        const valArray = [];

        this.buckets.forEach(bucket => {
            if (bucket !== undefined) {
                valArray.push(bucket[1]);
            }
        })

        return valArray;
    }

    // entries() returns an array that contains each key, value pair. Example: [[firstKey, firstValue], [secondKey, secondValue]]
    entries() {
        const nonUndefinedIndices = this.buckets.reduce((accumulator, currentValue, index) => {
            if (currentValue !== undefined) {
                accumulator.push(currentValue);
            }
            return accumulator;
        }, []);

        return nonUndefinedIndices;
    }
}