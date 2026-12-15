function challenge5(text) {
    if (text.trim() === "") {
        return 0;
    }

    let words = text.trim().split(/\s+/);

    return words.length;
}

console.log(challenge5("hello world"));
console.log(challenge5("this is the best day"));
console.log(challenge5("a bb ccc ddddddd e"));