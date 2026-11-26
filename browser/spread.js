function display(name,age,...num) {
    console.log(name);
    console.log(age);
    let sum = 0;
    for(let x of num) {
        sum += x;
        console.log('total Marks ${sum}');
}
display("sathyabama", 20, 90, 80, 70, 60);  