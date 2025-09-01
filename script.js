function secretCounter(name) {
    let counter = 0;
    return {
        increase: () => {
            counter ++;
            console.log(`${name} : ${counter}`);
        },
        decrease: () => {
            counter --;
            console.log(`${name} : ${counter}`);
        },
        value: () => {
            return counter;
        }
    }
}

a = secretCounter("A");
b = secretCounter("B");
a.increase();
a.decrease();
b.decrease();
